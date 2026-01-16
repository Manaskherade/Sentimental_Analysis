import requests
from bs4 import BeautifulSoup
import re
from urllib.parse import urlparse

class URLAnalyzer:
    """
    Analyzes web URLs to extract text content
    Supports articles, blog posts, and general web pages
    """
    
    def __init__(self):
        """Initialize the URL analyzer"""
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        print("URL Analyzer initialized")
    
    def analyze_url(self, url):
        """
        Extract text content from a URL
        
        Args:
            url: Web page URL
            
        Returns:
            dict: Extracted text and metadata
        """
        try:
            # Validate URL
            if not self._is_valid_url(url):
                return {
                    'success': False,
                    'error': 'Invalid URL format',
                    'text': ''
                }
            
            # Fetch the page
            response = requests.get(url, headers=self.headers, timeout=15)
            response.raise_for_status()
            
            # Parse HTML
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Remove script and style elements
            for script in soup(['script', 'style', 'nav', 'footer', 'header']):
                script.decompose()
            
            # Extract metadata
            metadata = self._extract_metadata(soup, url)
            
            # Extract main content
            text = self._extract_main_content(soup)
            
            return {
                'success': True,
                'text': text,
                'metadata': metadata,
                'has_content': len(text.strip()) > 0
            }
            
        except requests.exceptions.RequestException as e:
            return {
                'success': False,
                'error': f'Failed to fetch URL: {str(e)}',
                'text': ''
            }
        except Exception as e:
            return {
                'success': False,
                'error': f'URL analysis failed: {str(e)}',
                'text': ''
            }
    
    def _is_valid_url(self, url):
        """Validate URL format"""
        try:
            result = urlparse(url)
            return all([result.scheme, result.netloc])
        except:
            return False
    
    def _extract_metadata(self, soup, url):
        """Extract metadata from the page"""
        metadata = {
            'url': url,
            'domain': urlparse(url).netloc
        }
        
        # Try to get title
        title_tag = soup.find('title')
        if title_tag:
            metadata['title'] = title_tag.get_text().strip()
        else:
            og_title = soup.find('meta', property='og:title')
            metadata['title'] = og_title['content'] if og_title else 'Unknown'
        
        # Try to get description
        description_tag = soup.find('meta', attrs={'name': 'description'})
        if description_tag:
            metadata['description'] = description_tag.get('content', '')
        else:
            og_description = soup.find('meta', property='og:description')
            metadata['description'] = og_description['content'] if og_description else ''
        
        # Try to get author
        author_tag = soup.find('meta', attrs={'name': 'author'})
        if author_tag:
            metadata['author'] = author_tag.get('content', 'Unknown')
        
        return metadata
    
    def _extract_main_content(self, soup):
        """Extract main text content from the page"""
        # Try to find main content areas
        content_tags = [
            soup.find('article'),
            soup.find('main'),
            soup.find('div', class_=re.compile(r'content|article|post|entry', re.I)),
            soup.find('div', id=re.compile(r'content|article|post|entry', re.I))
        ]
        
        # Use the first found content area
        content_area = None
        for tag in content_tags:
            if tag:
                content_area = tag
                break
        
        # If no specific content area found, use body
        if not content_area:
            content_area = soup.find('body')
        
        if not content_area:
            return ''
        
        # Extract text from paragraphs and headings
        text_elements = content_area.find_all(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li'])
        
        # Combine text
        text_parts = []
        for element in text_elements:
            text = element.get_text().strip()
            if text and len(text) > 10:  # Filter out very short snippets
                text_parts.append(text)
        
        full_text = ' '.join(text_parts)
        
        # Clean up whitespace
        full_text = re.sub(r'\s+', ' ', full_text).strip()
        
        return full_text
