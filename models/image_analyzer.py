import os
from PIL import Image
import pytesseract
import requests
from io import BytesIO
import numpy as np

class ImageAnalyzer:
    """
    Analyzes images to extract text content for sentiment and fact checking
    Supports both local files and URLs
    """
    
    def __init__(self):
        """Initialize the image analyzer"""
        # Try to set tesseract path for Windows
        possible_paths = [
            r'C:\Program Files\Tesseract-OCR\tesseract.exe',
            r'C:\Program Files (x86)\Tesseract-OCR\tesseract.exe',
        ]
        
        for path in possible_paths:
            if os.path.exists(path):
                pytesseract.pytesseract.tesseract_cmd = path
                break
        
        print("Image Analyzer initialized")
    
    def analyze_image(self, image_source):
        """
        Extract text from an image
        
        Args:
            image_source: Can be a file path, URL, or PIL Image object
            
        Returns:
            dict: Extracted text and metadata
        """
        try:
            # Load image
            if isinstance(image_source, str):
                if image_source.startswith(('http://', 'https://')):
                    # Download image from URL
                    response = requests.get(image_source, timeout=10)
                    response.raise_for_status()
                    image = Image.open(BytesIO(response.content))
                else:
                    # Load from file path
                    image = Image.open(image_source)
            elif isinstance(image_source, Image.Image):
                image = image_source
            else:
                return {
                    'success': False,
                    'error': 'Invalid image source',
                    'text': ''
                }
            
            # Convert to RGB if necessary
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Extract text using OCR
            extracted_text = pytesseract.image_to_string(image)
            
            # Get image info
            width, height = image.size
            
            return {
                'success': True,
                'text': extracted_text.strip(),
                'metadata': {
                    'width': width,
                    'height': height,
                    'format': image.format,
                    'mode': image.mode
                },
                'has_text': len(extracted_text.strip()) > 0
            }
            
        except requests.exceptions.RequestException as e:
            return {
                'success': False,
                'error': f'Failed to download image: {str(e)}',
                'text': ''
            }
        except pytesseract.TesseractNotFoundError:
            return {
                'success': False,
                'error': 'Tesseract OCR not installed. Please install Tesseract-OCR.',
                'text': '',
                'install_instructions': 'Download from: https://github.com/UB-Mannheim/tesseract/wiki'
            }
        except Exception as e:
            return {
                'success': False,
                'error': f'Image analysis failed: {str(e)}',
                'text': ''
            }
    
    def analyze_image_file(self, file_data):
        """
        Analyze image from uploaded file data
        
        Args:
            file_data: Binary file data
            
        Returns:
            dict: Analysis results
        """
        try:
            image = Image.open(BytesIO(file_data))
            return self.analyze_image(image)
        except Exception as e:
            return {
                'success': False,
                'error': f'Failed to process image file: {str(e)}',
                'text': ''
            }
