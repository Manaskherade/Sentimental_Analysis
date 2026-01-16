import os
from youtube_transcript_api import YouTubeTranscriptApi
import re
import requests
from bs4 import BeautifulSoup

class VideoAnalyzer:
    """
    Analyzes videos to extract text content (captions, transcripts)
    Supports YouTube URLs and other video sources
    """
    
    def __init__(self):
        """Initialize the video analyzer"""
        print("Video Analyzer initialized")
    
    def analyze_video(self, video_url):
        """
        Extract text content from a video URL
        
        Args:
            video_url: URL of the video (YouTube, etc.)
            
        Returns:
            dict: Extracted text and metadata
        """
        try:
            # Check if it's a YouTube URL
            if self._is_youtube_url(video_url):
                return self._analyze_youtube_video(video_url)
            else:
                return {
                    'success': False,
                    'error': 'Currently only YouTube videos are supported',
                    'text': '',
                    'supported_platforms': ['YouTube']
                }
                
        except Exception as e:
            return {
                'success': False,
                'error': f'Video analysis failed: {str(e)}',
                'text': ''
            }
    
    def _is_youtube_url(self, url):
        """Check if URL is a YouTube video"""
        youtube_patterns = [
            r'(https?://)?(www\.)?(youtube\.com/watch\?v=|youtu\.be/)',
            r'youtube\.com/embed/',
            r'youtube\.com/v/',
            r'youtu\.be/',
            r'youtube\.com/shorts/'
        ]
        return any(re.search(pattern, url, re.IGNORECASE) for pattern in youtube_patterns)
    
    def _extract_youtube_id(self, url):
        """Extract video ID from YouTube URL"""
        patterns = [
            r'(?:youtube\.com/watch\?v=|youtu\.be/|youtube\.com/embed/|youtube\.com/v/|youtube\.com/shorts/)([0-9A-Za-z_-]{11})',
            r'(?:v=|/)([0-9A-Za-z_-]{11})(?:&|$)',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, url, re.IGNORECASE)
            if match:
                return match.group(1)
        return None
    
    def _analyze_youtube_video(self, url):
        """Analyze YouTube video and extract transcript"""
        try:
            # Extract video ID
            video_id = self._extract_youtube_id(url)
            if not video_id:
                return {
                    'success': False,
                    'error': 'Could not extract YouTube video ID',
                    'text': ''
                }
            
            # Get video metadata
            metadata = self._get_youtube_metadata(video_id)
            
            # Try to get transcript
            try:
                transcript_list = YouTubeTranscriptApi.get_transcript(video_id)
                
                # Combine all transcript segments
                full_text = ' '.join([segment['text'] for segment in transcript_list])
                
                return {
                    'success': True,
                    'text': full_text,
                    'metadata': {
                        'video_id': video_id,
                        'platform': 'YouTube',
                        'title': metadata.get('title', 'Unknown'),
                        'transcript_segments': len(transcript_list)
                    },
                    'has_transcript': True
                }
                
            except Exception as transcript_error:
                # Try to get auto-generated captions with multiple languages
                try:
                    transcript_list = YouTubeTranscriptApi.list_transcripts(video_id)
                    
                    # Try English first, then other common languages
                    languages = ['en', 'en-US', 'en-GB', 'es', 'es-419', 'fr', 'de', 'de-DE', 'pt', 'pt-BR', 'it', 'ja', 'ko', 'zh', 'zh-Hans', 'zh-Hant']
                    
                    for lang in languages:
                        try:
                            # Get available transcript language codes
                            available_langs = [t.language_code for t in transcript_list]
                            
                            # Try manually created transcript first
                            if lang in available_langs:
                                transcript = transcript_list.find_manually_created_transcript([lang])
                                try:
                                    segments = transcript.fetch()
                                    if segments:
                                        full_text = ' '.join([segment['text'] for segment in segments])
                                        
                                        return {
                                            'success': True,
                                            'text': full_text,
                                            'metadata': {
                                                'video_id': video_id,
                                                'platform': 'YouTube',
                                                'title': metadata.get('title', 'Unknown'),
                                                'transcript_type': 'manual',
                                                'language': lang
                                            },
                                            'has_transcript': True
                                        }
                                except Exception as fetch_error:
                                    print(f"Failed to fetch manual transcript for {lang}: {fetch_error}")
                                    continue
                            
                            # Try auto-generated transcript
                            try:
                                transcript = transcript_list.find_generated_transcript([lang])
                                segments = transcript.fetch()
                                if segments:
                                    full_text = ' '.join([segment['text'] for segment in segments])
                                    
                                    return {
                                        'success': True,
                                        'text': full_text,
                                        'metadata': {
                                            'video_id': video_id,
                                            'platform': 'YouTube',
                                            'title': metadata.get('title', 'Unknown'),
                                            'transcript_type': 'auto-generated',
                                            'language': lang
                                        },
                                        'has_transcript': True
                                    }
                            except Exception as fetch_error:
                                print(f"Failed to fetch auto transcript for {lang}: {fetch_error}")
                                continue
                                
                        except Exception as lang_error:
                            print(f"Error processing language {lang}: {lang_error}")
                            continue
                    
                    # If no transcripts found in any language, try to get video metadata as fallback
                    available_transcripts = []
                    try:
                        for transcript in transcript_list:
                            available_transcripts.append({
                                'language': transcript.language,
                                'language_code': transcript.language_code,
                                'is_generated': transcript.is_generated,
                                'is_translatable': transcript.is_translatable
                            })
                    except:
                        pass
                    
                    # Fallback: Try to get video description and title as text content
                    fallback_text = self._get_video_description(video_id)
                    
                    return {
                        'success': True if fallback_text else False,
                        'text': fallback_text,
                        'metadata': {
                            **metadata,
                            'available_transcripts': available_transcripts,
                            'tried_languages': languages,
                            'transcript_type': 'metadata_fallback' if fallback_text else 'none'
                        },
                        'has_transcript': bool(fallback_text),
                        'note': 'Using video metadata as fallback since transcripts could not be fetched' if fallback_text else 'No transcript or metadata available'
                    }
                    
                except Exception as fallback_error:
                    return {
                        'success': False,
                        'error': f'No transcript available for this video. This may be because: 1) Video has no captions, 2) Video is private/restricted, 3) Captions are disabled by uploader. Original error: {str(transcript_error)}',
                        'text': '',
                        'metadata': metadata,
                        'has_transcript': False,
                        'suggestions': [
                            'Try a different YouTube video that has captions enabled',
                            'Check if the video is public and accessible',
                            'Some creators disable captions for their videos'
                        ]
                    }
                    
        except Exception as e:
            return {
                'success': False,
                'error': f'YouTube analysis failed: {str(e)}',
                'text': ''
            }
    
    def _get_video_description(self, video_id):
        """Get video description as fallback text content"""
        try:
            url = f'https://www.youtube.com/watch?v={video_id}'
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
            response = requests.get(url, timeout=10, headers=headers)
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Try to extract title and description
            title_tag = soup.find('meta', property='og:title')
            desc_tag = soup.find('meta', property='og:description')
            
            title = title_tag['content'] if title_tag else ''
            description = desc_tag['content'] if desc_tag else ''
            
            # Combine title and description
            fallback_text = f"{title}. {description}" if title and description else title or description
            
            return fallback_text.strip() if fallback_text else ''
            
        except Exception as e:
            print(f"Failed to get video description: {e}")
            return ''
    
    def _get_youtube_metadata(self, video_id):
        """Get basic metadata about a YouTube video"""
        try:
            url = f'https://www.youtube.com/watch?v={video_id}'
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
            response = requests.get(url, timeout=10, headers=headers)
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Try to extract title
            title_tag = soup.find('meta', property='og:title')
            title = title_tag['content'] if title_tag else 'Unknown'
            
            return {
                'video_id': video_id,
                'title': title,
                'url': url
            }
        except Exception as e:
            return {
                'video_id': video_id,
                'title': 'Unknown',
                'url': f'https://www.youtube.com/watch?v={video_id}',
                'metadata_error': str(e)
            }
