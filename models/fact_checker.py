import re
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import numpy as np

class FactChecker:
    """
    Fact checker to detect potentially true or false content
    Uses NLI (Natural Language Inference) models and heuristics
    """
    
    def __init__(self):
        """Initialize the fact checker with pre-trained models"""
        try:
            # Load a model fine-tuned for fake news detection or NLI
            # Using a general NLI model as a proxy for truthfulness
            model_name = "microsoft/deberta-v3-base"
            
            # Try to load the model, but don't fail if unavailable
            try:
                self.tokenizer = AutoTokenizer.from_pretrained(model_name)
                self.model = AutoModelForSequenceClassification.from_pretrained(
                    "microsoft/deberta-v3-base",
                    num_labels=2
                )
                self.model.eval()
                self.model_available = True
            except:
                self.model_available = False
                print("Advanced fact-checking model not available, using heuristic approach")
            
            # Define patterns that suggest false/misleading content
            self.suspicious_patterns = [
                r'\b(shocking|unbelievable|miracle|secret|they don\'t want you to know)\b',
                r'\b(100%|guaranteed|proven|scientists hate)\b',
                r'\b(click here|act now|limited time)\b',
                r'!!!+',
                r'\b(fake|hoax|scam|lie|false)\b'
            ]
            
            # Define patterns that suggest credible content
            self.credible_patterns = [
                r'\b(study|research|according to|data shows|evidence)\b',
                r'\b(university|institute|journal|published)\b',
                r'\b(professor|doctor|expert|scientist)\b'
            ]
            
            print("Fact Checker initialized successfully")
        except Exception as e:
            print(f"Warning: Fact checker initialization error: {e}")
            self.model_available = False
    
    def check(self, text):
        """
        Check if content appears to be true or false
        
        Args:
            text (str): Text to check
            
        Returns:
            dict: Fact check results with label, confidence, and reasoning
        """
        if not text or len(text.strip()) == 0:
            return {
                'label': 'uncertain',
                'confidence': 0.0,
                'reasoning': 'No text provided',
                'indicators': []
            }
        
        # Perform heuristic analysis
        heuristic_result = self._heuristic_check(text)
        
        # If advanced model is available, combine with model prediction
        if self.model_available:
            model_result = self._model_check(text)
            return self._combine_fact_results(heuristic_result, model_result)
        else:
            return heuristic_result
    
    def _heuristic_check(self, text):
        """Check text using pattern-based heuristics"""
        text_lower = text.lower()
        
        # Count suspicious patterns
        suspicious_count = sum(
            len(re.findall(pattern, text_lower, re.IGNORECASE))
            for pattern in self.suspicious_patterns
        )
        
        # Count credible patterns
        credible_count = sum(
            len(re.findall(pattern, text_lower, re.IGNORECASE))
            for pattern in self.credible_patterns
        )
        
        # Analyze text characteristics
        indicators = []
        
        # Check for excessive punctuation
        exclamation_count = text.count('!')
        if exclamation_count > 3:
            indicators.append('Excessive exclamation marks')
            suspicious_count += 1
        
        # Check for all caps words
        words = text.split()
        caps_words = [w for w in words if w.isupper() and len(w) > 2]
        if len(caps_words) > len(words) * 0.3:
            indicators.append('Excessive capitalization')
            suspicious_count += 1
        
        # Check for clickbait phrases
        if re.search(r'you won\'t believe|what happened next|shocking', text_lower):
            indicators.append('Clickbait language detected')
            suspicious_count += 1
        
        # Check for credible indicators
        if re.search(r'study|research|according to', text_lower):
            indicators.append('References to research/studies')
            credible_count += 1
        
        # Calculate confidence score
        total_indicators = suspicious_count + credible_count
        
        if total_indicators == 0:
            label = 'uncertain'
            confidence = 0.5
            indicators.append('No strong indicators found')
        elif credible_count > suspicious_count:
            label = 'likely_true'
            confidence = min(0.5 + (credible_count / (total_indicators * 2)), 0.85)
            indicators.append(f'Found {credible_count} credibility indicators')
        elif suspicious_count > credible_count:
            label = 'likely_false'
            confidence = min(0.5 + (suspicious_count / (total_indicators * 2)), 0.85)
            indicators.append(f'Found {suspicious_count} suspicious indicators')
        else:
            label = 'uncertain'
            confidence = 0.5
        
        return {
            'label': label,
            'confidence': confidence,
            'reasoning': 'Heuristic analysis based on text patterns',
            'indicators': indicators,
            'details': {
                'suspicious_count': suspicious_count,
                'credible_count': credible_count
            }
        }
    
    def _model_check(self, text):
        """Check text using ML model"""
        try:
            # Tokenize input
            inputs = self.tokenizer(
                text,
                return_tensors="pt",
                truncation=True,
                max_length=512,
                padding=True
            )
            
            # Get predictions
            with torch.no_grad():
                outputs = self.model(**inputs)
                predictions = torch.nn.functional.softmax(outputs.logits, dim=-1)
            
            # Extract scores
            scores = predictions[0].tolist()
            false_score = scores[0]
            true_score = scores[1]
            
            # Determine label
            if true_score > false_score:
                label = 'likely_true'
                confidence = true_score
            else:
                label = 'likely_false'
                confidence = false_score
            
            return {
                'label': label,
                'confidence': confidence,
                'reasoning': 'ML model prediction',
                'details': {
                    'true_score': true_score,
                    'false_score': false_score
                }
            }
        except Exception as e:
            print(f"Model check error: {e}")
            return None
    
    def _combine_fact_results(self, heuristic_result, model_result):
        """Combine heuristic and model results"""
        if not model_result:
            return heuristic_result
        
        # Weight model more heavily (60%) vs heuristics (40%)
        heuristic_score = 1.0 if heuristic_result['label'] == 'likely_true' else 0.0
        model_score = 1.0 if model_result['label'] == 'likely_true' else 0.0
        
        combined_score = (model_score * 0.6 + heuristic_score * 0.4)
        combined_confidence = (
            model_result['confidence'] * 0.6 +
            heuristic_result['confidence'] * 0.4
        )
        
        # Determine final label
        if combined_score > 0.6:
            label = 'likely_true'
        elif combined_score < 0.4:
            label = 'likely_false'
        else:
            label = 'uncertain'
        
        return {
            'label': label,
            'confidence': combined_confidence,
            'reasoning': 'Combined heuristic and ML analysis',
            'indicators': heuristic_result['indicators'],
            'details': {
                'heuristic': heuristic_result,
                'model': model_result,
                'combined_score': combined_score
            }
        }
