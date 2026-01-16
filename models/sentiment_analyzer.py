import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import numpy as np
from textblob import TextBlob
import nltk

class SentimentAnalyzer:
    """
    Advanced sentiment analyzer using transformer models
    Combines BERT-based analysis with TextBlob for comprehensive results
    """
    
    def __init__(self):
        """Initialize the sentiment analyzer with pre-trained models"""
        try:
            # Download required NLTK data
            try:
                nltk.data.find('tokenizers/punkt')
            except LookupError:
                nltk.download('punkt', quiet=True)
            
            # Load pre-trained sentiment analysis model
            model_name = "distilbert-base-uncased-finetuned-sst-2-english"
            self.tokenizer = AutoTokenizer.from_pretrained(model_name)
            self.model = AutoModelForSequenceClassification.from_pretrained(model_name)
            self.model.eval()
            
            print("Sentiment Analyzer initialized successfully")
        except Exception as e:
            print(f"Warning: Could not load transformer model: {e}")
            self.tokenizer = None
            self.model = None
    
    def analyze(self, text):
        """
        Analyze sentiment of the given text
        
        Args:
            text (str): Text to analyze
            
        Returns:
            dict: Sentiment analysis results with label, score, and details
        """
        if not text or len(text.strip()) == 0:
            return {
                'label': 'neutral',
                'score': 0.5,
                'confidence': 0.0,
                'details': {
                    'positive': 0.0,
                    'negative': 0.0,
                    'neutral': 1.0
                }
            }
        
        # Use transformer model if available
        if self.model and self.tokenizer:
            transformer_result = self._analyze_with_transformer(text)
        else:
            transformer_result = None
        
        # Use TextBlob as backup/complement
        textblob_result = self._analyze_with_textblob(text)
        
        # Combine results
        if transformer_result:
            return self._combine_results(transformer_result, textblob_result)
        else:
            return textblob_result
    
    def _analyze_with_transformer(self, text):
        """Analyze sentiment using transformer model"""
        try:
            # Tokenize and prepare input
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
            negative_score = scores[0]
            positive_score = scores[1]
            
            # Determine label and confidence
            if positive_score > negative_score:
                label = 'positive'
                confidence = positive_score
            else:
                label = 'negative'
                confidence = negative_score
            
            return {
                'label': label,
                'score': positive_score,
                'confidence': confidence,
                'details': {
                    'positive': positive_score,
                    'negative': negative_score,
                    'neutral': 0.0
                }
            }
        except Exception as e:
            print(f"Transformer analysis error: {e}")
            return None
    
    def _analyze_with_textblob(self, text):
        """Analyze sentiment using TextBlob"""
        try:
            blob = TextBlob(text)
            polarity = blob.sentiment.polarity
            subjectivity = blob.sentiment.subjectivity
            
            # Map polarity to label
            if polarity > 0.1:
                label = 'positive'
            elif polarity < -0.1:
                label = 'negative'
            else:
                label = 'neutral'
            
            # Normalize polarity to 0-1 range
            score = (polarity + 1) / 2
            
            return {
                'label': label,
                'score': score,
                'confidence': abs(polarity),
                'details': {
                    'polarity': polarity,
                    'subjectivity': subjectivity,
                    'positive': max(0, polarity),
                    'negative': max(0, -polarity),
                    'neutral': 1 - abs(polarity)
                }
            }
        except Exception as e:
            print(f"TextBlob analysis error: {e}")
            return {
                'label': 'neutral',
                'score': 0.5,
                'confidence': 0.0,
                'details': {}
            }
    
    def _combine_results(self, transformer_result, textblob_result):
        """Combine results from both analyzers"""
        # Weight transformer more heavily (70%) vs TextBlob (30%)
        combined_score = (
            transformer_result['score'] * 0.7 +
            textblob_result['score'] * 0.3
        )
        
        # Determine final label based on combined score
        if combined_score > 0.6:
            label = 'positive'
        elif combined_score < 0.4:
            label = 'negative'
        else:
            label = 'neutral'
        
        return {
            'label': label,
            'score': combined_score,
            'confidence': transformer_result['confidence'],
            'details': {
                'transformer': transformer_result,
                'textblob': textblob_result,
                'combined_score': combined_score
            }
        }
