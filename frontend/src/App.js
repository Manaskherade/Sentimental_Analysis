import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Smile, 
  Frown, 
  Meh,
  TrendingUp,
  Shield,
  Loader,
  FileText,
  Image as ImageIcon,
  Video,
  Link as LinkIcon,
  Sparkles,
  Zap,
  Brain,
  Eye,
  BarChart3,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [inputType, setInputType] = useState('text');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyzeContent = async () => {
    // Validation based on input type
    if (inputType === 'text') {
      if (!text.trim()) {
        setError('Please enter some text to analyze');
        return;
      }
    } else {
      if (!url.trim()) {
        setError(`Please enter a ${inputType} URL`);
        return;
      }
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        type: inputType,
      };

      if (inputType === 'text') {
        payload.text = text;
      } else {
        payload.url = url;
      }

      const response = await axios.post(`${API_URL}/api/analyze`, payload);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze content. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentIcon = (label) => {
    switch (label) {
      case 'positive':
        return <Smile className="w-8 h-8 text-green-500" />;
      case 'negative':
        return <Frown className="w-8 h-8 text-red-500" />;
      default:
        return <Meh className="w-8 h-8 text-gray-500" />;
    }
  };

  const getFactIcon = (label) => {
    switch (label) {
      case 'likely_true':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'likely_false':
        return <XCircle className="w-8 h-8 text-red-500" />;
      default:
        return <AlertCircle className="w-8 h-8 text-yellow-500" />;
    }
  };

  const getSentimentColor = (label) => {
    switch (label) {
      case 'positive':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'negative':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getFactColor = (label) => {
    switch (label) {
      case 'likely_true':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'likely_false':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const formatLabel = (label) => {
    return label.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-2xl shadow-lg">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                <Sparkles className="w-4 h-4 text-yellow-900" />
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white flex items-center space-x-3">
                <span>Sentiment Analysis</span>
                <span className="text-purple-300">&</span>
                <span>Fact Checker</span>
              </h1>
              <p className="text-purple-200 mt-2 flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>AI-powered content analysis with advanced transformer models</span>
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-white text-sm font-medium">Advanced AI</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Input Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              Choose Analysis Type
            </h2>
          </div>
          
          {/* Input Type Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <button
              onClick={() => setInputType('text')}
              className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 transform hover:scale-105 ${
                inputType === 'text'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <FileText className={`w-8 h-8 ${inputType === 'text' ? 'text-white' : 'text-purple-300'}`} />
                <span className="font-semibold">Text</span>
                <span className="text-xs opacity-75">Direct input</span>
              </div>
              {inputType === 'text' && (
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
              )}
            </button>
            
            <button
              onClick={() => setInputType('image')}
              className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 transform hover:scale-105 ${
                inputType === 'image'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <ImageIcon className={`w-8 h-8 ${inputType === 'image' ? 'text-white' : 'text-purple-300'}`} />
                <span className="font-semibold">Image</span>
                <span className="text-xs opacity-75">OCR analysis</span>
              </div>
              {inputType === 'image' && (
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
              )}
            </button>
            
            <button
              onClick={() => setInputType('video')}
              className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 transform hover:scale-105 ${
                inputType === 'video'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <Video className={`w-8 h-8 ${inputType === 'video' ? 'text-white' : 'text-purple-300'}`} />
                <span className="font-semibold">Video</span>
                <span className="text-xs opacity-75">YouTube transcript</span>
              </div>
              {inputType === 'video' && (
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
              )}
            </button>
            
            <button
              onClick={() => setInputType('url')}
              className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 transform hover:scale-105 ${
                inputType === 'url'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <LinkIcon className={`w-8 h-8 ${inputType === 'url' ? 'text-white' : 'text-purple-300'}`} />
                <span className="font-semibold">Web Page</span>
                <span className="text-xs opacity-75">Content extraction</span>
              </div>
              {inputType === 'url' && (
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
              )}
            </button>
          </div>

          {/* Text Input */}
          {inputType === 'text' && (
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white mb-3">
                Enter Text to Analyze
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type or paste your text here... (e.g., news article, social media post, review, etc.)"
                className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-purple-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-y min-h-[150px]"
                rows="6"
              />
              <div className="flex items-center justify-between">
                <div className="text-sm text-purple-200">
                  {text.length} characters
                </div>
                {text.length > 0 && (
                  <div className="flex items-center space-x-2 text-sm text-purple-200">
                    <Clock className="w-4 h-4" />
                    <span>Ready to analyze</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Image URL Input */}
          {inputType === 'image' && (
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white mb-3">
                Enter Image URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-purple-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
              <div className="bg-purple-800/30 backdrop-blur-sm rounded-xl p-4 border border-purple-600/30">
                <p className="text-purple-200 text-sm flex items-center space-x-2">
                  <ImageIcon className="w-4 h-4" />
                  <span>Enter a direct link to an image. Text will be extracted using OCR technology.</span>
                </p>
              </div>
            </div>
          )}

          {/* Video URL Input */}
          {inputType === 'video' && (
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white mb-3">
                Enter Video URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-purple-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
              <div className="bg-purple-800/30 backdrop-blur-sm rounded-xl p-4 border border-purple-600/30">
                <p className="text-purple-200 text-sm flex items-center space-x-2">
                  <Video className="w-4 h-4" />
                  <span>Currently supports YouTube videos. Transcript will be extracted automatically.</span>
                </p>
              </div>
            </div>
          )}

          {/* Web Page URL Input */}
          {inputType === 'url' && (
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white mb-3">
                Enter Web Page URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/article"
                className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-purple-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
              <div className="bg-purple-800/30 backdrop-blur-sm rounded-xl p-4 border border-purple-600/30">
                <p className="text-purple-200 text-sm flex items-center space-x-2">
                  <LinkIcon className="w-4 h-4" />
                  <span>Enter any web page URL. Main content will be extracted for analysis.</span>
                </p>
              </div>
            </div>
          )}
          
          <div className="mt-8 flex justify-end">
            <button
              onClick={analyzeContent}
              disabled={loading || (inputType === 'text' ? !text.trim() : !url.trim())}
              className="group relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl flex items-center space-x-3"
            >
              {loading ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Search className="w-6 h-6" />
                  <span>Analyze Content</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-2xl flex items-start space-x-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-200">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-8">
            {/* Overall Summary */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-2xl">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">
                  Analysis Results
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Sentiment Result */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-xl">
                      {getSentimentIcon(result.overall.sentiment_label)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Sentiment
                      </h3>
                      <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold border ${getSentimentColor(result.overall.sentiment_label)}`}>
                        {formatLabel(result.overall.sentiment_label)}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-200">Confidence Score</span>
                      <span className="font-bold text-white">
                        {(result.overall.sentiment_score * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all duration-700"
                        style={{ width: `${result.overall.sentiment_score * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Fact Check Result */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
                      {getFactIcon(result.overall.truthfulness)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Truthfulness
                      </h3>
                      <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold border ${getFactColor(result.overall.truthfulness)}`}>
                        {formatLabel(result.overall.truthfulness)}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-200">Confidence Score</span>
                      <span className="font-bold text-white">
                        {(result.overall.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-700"
                        style={{ width: `${result.overall.confidence * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Sentiment Details */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-3 rounded-xl">
                    <Smile className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Sentiment Details
                  </h3>
                </div>
                {result.sentiment.details && (
                  <div className="space-y-4">
                    {result.sentiment.details.positive !== undefined && (
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-purple-200 font-medium">Positive</span>
                          <span className="font-bold text-green-400">
                            {(result.sentiment.details.positive * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all duration-700"
                            style={{ width: `${result.sentiment.details.positive * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                    {result.sentiment.details.negative !== undefined && (
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-purple-200 font-medium">Negative</span>
                          <span className="font-bold text-red-400">
                            {(result.sentiment.details.negative * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-red-500 to-pink-600 h-3 rounded-full transition-all duration-700"
                            style={{ width: `${result.sentiment.details.negative * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                    {result.sentiment.details.neutral !== undefined && (
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-purple-200 font-medium">Neutral</span>
                          <span className="font-bold text-gray-300">
                            {(result.sentiment.details.neutral * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-gray-500 to-gray-600 h-3 rounded-full transition-all duration-700"
                            style={{ width: `${result.sentiment.details.neutral * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Fact Check Details */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-xl">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Fact Check Details
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                    <p className="text-sm text-purple-200 mb-2 font-medium">Analysis Method</p>
                    <p className="text-white font-semibold">
                      {result.factCheck.reasoning}
                    </p>
                  </div>
                  {result.factCheck.indicators && result.factCheck.indicators.length > 0 && (
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                      <p className="text-sm text-purple-200 mb-3 font-medium">Key Indicators</p>
                      <ul className="space-y-2">
                        {result.factCheck.indicators.map((indicator, index) => (
                          <li key={index} className="text-sm text-white flex items-start">
                            <span className="text-cyan-400 mr-2">•</span>
                            <span>{indicator}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Analyzed Text */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-xl">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Analyzed Content
                  </h3>
                </div>
                <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full text-sm font-bold">
                  {result.input_type === 'text' ? 'Text' : 
                   result.input_type === 'image' ? 'Image (OCR)' :
                   result.input_type === 'video' ? 'Video (Transcript)' :
                   'Web Page'}
                </span>
              </div>
              
              {result.extraction && result.extraction.metadata && (
                <div className="mb-6 p-4 bg-blue-500/20 backdrop-blur-sm rounded-2xl border border-blue-500/30">
                  <p className="text-sm font-bold text-blue-200 mb-3">Source Information:</p>
                  {result.extraction.metadata.title && (
                    <p className="text-sm text-blue-100 mb-2">
                      <span className="font-medium">Title:</span> {result.extraction.metadata.title}
                    </p>
                  )}
                  {result.extraction.metadata.url && (
                    <p className="text-sm text-blue-100 mb-2 truncate">
                      <span className="font-medium">URL:</span> {result.extraction.metadata.url}
                    </p>
                  )}
                  {result.extraction.metadata.platform && (
                    <p className="text-sm text-blue-100">
                      <span className="font-medium">Platform:</span> {result.extraction.metadata.platform}
                    </p>
                  )}
                </div>
              )}
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <p className="text-white leading-relaxed whitespace-pre-wrap">
                  {result.text}
                </p>
                {result.full_text_length > 500 && (
                  <p className="text-sm text-purple-200 mt-4 italic">
                    Showing first 500 characters of {result.full_text_length} total characters
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        {!result && !loading && (
          <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-2xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                How It Works
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-xl flex-shrink-0">
                    <Smile className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">
                      Sentiment Analysis
                    </h3>
                    <p className="text-purple-200 text-sm leading-relaxed">
                      Uses advanced transformer models (BERT) combined with TextBlob to analyze emotional tone of your content - positive, negative, or neutral.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">
                      Fact Checking
                    </h3>
                    <p className="text-purple-200 text-sm leading-relaxed">
                      Analyzes text patterns, credibility indicators, and linguistic features to assess whether content appears truthful or potentially misleading.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-xl flex-shrink-0">
                    <ImageIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">
                      Image Analysis (OCR)
                    </h3>
                    <p className="text-purple-200 text-sm leading-relaxed">
                      Extracts text from images using Optical Character Recognition (OCR) technology, then analyzes the extracted content.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-xl flex-shrink-0">
                    <Video className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">
                      Video & Web Analysis
                    </h3>
                    <p className="text-purple-200 text-sm leading-relaxed">
                      Extracts transcripts from YouTube videos and content from web pages for comprehensive multi-modal analysis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-md border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <p className="text-white text-lg font-semibold">
                Sentiment Analysis & Fact Checking Tool
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-purple-200">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm">Powered by Advanced AI</span>
              </div>
              <div className="flex items-center space-x-2 text-purple-200">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-sm">Transformer Models</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
