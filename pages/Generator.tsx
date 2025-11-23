import React, { useState, useEffect, useRef } from 'react';
import { Button, Input, TextArea, Select, Slider, useToast } from '../components/ui';
import { STYLE_PRESETS, ASPECT_RATIOS } from '../constants';
import { GenerationSettings, GeneratedImage } from '../types';
import { generateImage, GlobalStore } from '../services/mockApi';
import { Download, Sparkles, History, Maximize2, Upload, RefreshCw, X, Wand2, Sliders, ChevronDown, ChevronUp } from 'lucide-react';

export const Generator: React.FC = () => {
  const { addToast } = useToast();
  const [settings, setSettings] = useState<GenerationSettings>({
    prompt: '',
    negativePrompt: '',
    aspectRatio: '1:1',
    steps: 30,
    cfgScale: 7.5,
    stylePreset: 'photorealistic'
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  
  // Mobile UI States
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showMobileHistory, setShowMobileHistory] = useState(false);

  // Image Input State for Editing
  const [inputImage, setInputImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Simulate progress
  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 90 ? 90 : prev + 2)); 
      }, 300);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!settings.prompt) {
      addToast("Please enter a prompt first.", "error");
      return;
    }

    setIsGenerating(true);
    // On mobile, close settings when generating to show result
    if (window.innerWidth < 768) setIsSettingsOpen(false);
    
    try {
      const result = await generateImage(settings, inputImage || undefined);
      setCurrentImage(result);
      setHistory(prev => [result, ...prev]);
      
      // Save to Global Store so it appears in Gallery
      GlobalStore.addImage(result);
      
      setProgress(100);
      addToast("Image generated successfully!", "success");
    } catch (error: any) {
      console.error("Generation failed", error);
      addToast(error.message || "Failed to generate image.", "error");
      setProgress(0);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyHistory = (img: GeneratedImage) => {
    setCurrentImage(img);
    setSettings(img.settings);
    setShowMobileHistory(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setInputImage(reader.result as string);
        addToast("Reference image uploaded", "info");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUseAsInput = () => {
    if (currentImage) {
      setInputImage(currentImage.url);
      addToast("Set as reference image", "success");
    }
  };

  const clearInputImage = () => {
    setInputImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = async () => {
    if (!currentImage) return;
    try {
      const response = await fetch(currentImage.url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `somaliai-gen-${currentImage.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      addToast("Download started", "success");
    } catch (error) {
      const link = document.createElement('a');
      link.href = currentImage.url;
      link.target = "_blank";
      link.download = `somaliai-gen-${currentImage.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleFullScreen = () => {
    if (imageRef.current) {
      if (!document.fullscreenElement) {
        imageRef.current.requestFullscreen().catch(err => {
          console.error("Error attempting to enable full-screen mode:", err);
          addToast("Fullscreen not supported", "error");
        });
      } else {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="h-full flex flex-col md:flex-row overflow-hidden bg-white dark:bg-[#05080f] transition-colors duration-300 relative">
      
      {/* LEFT: Controls Sidebar */}
      <div className="w-full md:w-80 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 md:p-6 overflow-y-auto custom-scrollbar transition-colors duration-300 flex flex-col max-h-[40vh] md:max-h-full">
        
        <div className="p-4 md:p-0">
          <h2 className="hidden md:flex text-lg font-semibold mb-6 items-center text-gray-900 dark:text-gray-100">
            <Sparkles className="w-5 h-5 mr-2 text-primary-500" /> 
            Studio Controls
          </h2>
          
          <div className="space-y-4 md:space-y-6">
            
            {/* Input Image Section */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:block">Input Image (Optional)</label>
              {!inputImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 rounded-lg p-3 md:p-4 text-center cursor-pointer transition-colors bg-white dark:bg-gray-900/50 flex items-center justify-center gap-2 md:block"
                >
                  <Upload className="w-5 h-5 md:w-6 md:h-6 md:mx-auto md:mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">Upload <span className="hidden md:inline">Reference</span></p>
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                </div>
              ) : (
                <div className="relative rounded-lg overflow-hidden border border-primary-500/50 group inline-block md:block">
                  <img src={inputImage} alt="Input" className="w-16 h-16 md:w-full md:h-32 object-cover" />
                  <button 
                    onClick={clearInputImage}
                    className="absolute top-0 right-0 p-1 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors"
                  >
                    <X className="w-3 h-3 md:w-4 md:h-4" />
                  </button>
                  <div className="hidden md:block absolute bottom-0 inset-x-0 bg-black/60 p-1 text-center text-xs text-white">
                    Ref Image
                  </div>
                </div>
              )}
            </div>

            {/* Prompt Area */}
            <div className="relative">
              <TextArea 
                label="Prompt" 
                placeholder={inputImage ? "Describe changes..." : "Describe your imagination..."}
                rows={3} 
                className="min-h-[80px] pr-8"
                value={settings.prompt}
                onChange={(e) => setSettings({...settings, prompt: e.target.value})}
              />
              <button 
                className="absolute top-0 right-0 mt-7 mr-2 p-1.5 text-gray-400 hover:text-primary-500 transition-colors rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                title="Surprise Me"
                onClick={() => {
                  const prompts = [
                    "A futuristic city floating in the clouds, cyberpunk style, neon lights",
                    "A serene japanese garden with cherry blossoms, digital art, high detail",
                    "Portrait of a cyborg warrior, intricate armor, cinematic lighting, 8k",
                    "A cute robot playing with a kitten in a meadow, pixar style, vibrant colors",
                    "Abstract oil painting of a stormy ocean, dramatic waves, emotional"
                  ];
                  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
                  setSettings({...settings, prompt: randomPrompt});
                  addToast("Random prompt applied!", "info");
                }}
              >
                <Sparkles className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile: Toggle Advanced Settings */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="flex items-center text-sm font-medium text-primary-600 dark:text-primary-400 focus:outline-none"
              >
                {isSettingsOpen ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                {isSettingsOpen ? 'Hide Settings' : 'Advanced Settings'}
              </button>
            </div>

            {/* Advanced Settings */}
            <div className={`space-y-4 md:space-y-6 ${isSettingsOpen ? 'block' : 'hidden md:block'}`}>
              <Input 
                label="Negative Prompt" 
                placeholder="blurry, bad anatomy..."
                value={settings.negativePrompt}
                onChange={(e) => setSettings({...settings, negativePrompt: e.target.value})}
              />

              <div className="grid grid-cols-2 gap-4">
                <Select 
                  label="Style"
                  options={STYLE_PRESETS.map(s => ({ value: s.id, label: s.label }))}
                  value={settings.stylePreset}
                  onChange={(e) => setSettings({...settings, stylePreset: e.target.value})}
                />
                
                <Select 
                  label="Ratio"
                  options={ASPECT_RATIOS.map(r => ({ value: r.value, label: r.label }))}
                  value={settings.aspectRatio}
                  onChange={(e) => setSettings({...settings, aspectRatio: e.target.value as any})}
                />
              </div>

              <div className="pt-2 md:pt-4 md:border-t border-gray-200 dark:border-gray-800 space-y-4 md:space-y-6">
                <Slider 
                  label="Guidance (CFG)"
                  min={1} max={20} step={0.5}
                  value={settings.cfgScale}
                  onChange={(e) => setSettings({...settings, cfgScale: parseFloat(e.target.value)})}
                />
                
                <Slider 
                  label="Steps"
                  min={10} max={150} step={1}
                  value={settings.steps}
                  onChange={(e) => setSettings({...settings, steps: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <Button 
              className="w-full py-3 mt-4 text-base shadow-xl" 
              onClick={handleGenerate}
              isLoading={isGenerating}
              disabled={!settings.prompt.trim()}
            >
              {isGenerating ? (inputImage ? 'Refining...' : 'Generating...') : (inputImage ? 'Edit Image' : 'Generate Image')}
            </Button>
          </div>
        </div>
      </div>

      {/* CENTER: Canvas / Viewport */}
      <div className="flex-1 bg-gray-100 dark:bg-[#05080f] relative flex flex-col items-center justify-start md:justify-center p-4 md:p-10 transition-colors duration-300 overflow-y-auto">
        
        <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        </div>

        <button 
          onClick={() => setShowMobileHistory(true)}
          className="md:hidden absolute top-4 right-4 z-20 p-2 bg-white/80 dark:bg-black/60 backdrop-blur rounded-full shadow-sm text-gray-600 dark:text-gray-300"
        >
          <History className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-4xl min-h-[300px] flex flex-col items-center justify-center my-auto">
          {isGenerating && progress < 100 ? (
            <div className="flex flex-col items-center justify-center space-y-4 z-10 p-8">
              <div className="w-64 h-2 bg-gray-300 dark:bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-500 to-purple-500 transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-mono text-sm animate-pulse">
                {inputImage ? 'Processing pixels...' : 'Dreaming pixels...'} {progress}%
              </p>
            </div>
          ) : currentImage ? (
            <div className="flex flex-col items-center w-full justify-center">
              <div className="relative group shadow-2xl shadow-gray-400/20 dark:shadow-black/50 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800/50 bg-white dark:bg-black w-auto max-w-full">
                <img 
                  ref={imageRef}
                  src={currentImage.url} 
                  alt={currentImage.prompt}
                  className="max-h-[60vh] md:max-h-[calc(100vh-16rem)] w-auto object-contain mx-auto" 
                />
                
                <div className="absolute top-2 right-2 md:top-4 md:right-4 flex space-x-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={handleDownload}
                    className="p-2 bg-white/90 dark:bg-black/60 hover:bg-white dark:hover:bg-black/80 text-gray-900 dark:text-white rounded-lg backdrop-blur-md transition-colors shadow-lg border border-gray-200 dark:border-gray-700" 
                    title="Download Image"
                  >
                    <Download className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                  <button 
                    onClick={handleFullScreen}
                    className="p-2 bg-white/90 dark:bg-black/60 hover:bg-white dark:hover:bg-black/80 text-gray-900 dark:text-white rounded-lg backdrop-blur-md transition-colors shadow-lg border border-gray-200 dark:border-gray-700" 
                    title="View Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 md:mt-6 flex flex-wrap justify-center gap-2 md:gap-3 bg-white/90 dark:bg-gray-900/80 p-2 rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg backdrop-blur-sm z-10">
                 <Button variant="secondary" onClick={handleUseAsInput} className="text-xs md:text-sm px-3 py-1.5 h-auto">
                   <Upload className="w-3 h-3 md:w-4 md:h-4 mr-1.5" /> Use as Input
                 </Button>
                 <Button variant="secondary" onClick={() => {
                    handleUseAsInput();
                    setSettings({...settings, prompt: settings.prompt + ", high detail, enhanced, 4k"});
                    addToast("Enhance mode activated", "info");
                 }} className="text-xs md:text-sm px-3 py-1.5 h-auto">
                   <Wand2 className="w-3 h-3 md:w-4 md:h-4 mr-1.5" /> Enhance
                 </Button>
                 <Button variant="secondary" onClick={handleGenerate} className="text-xs md:text-sm px-3 py-1.5 h-auto">
                   <RefreshCw className="w-3 h-3 md:w-4 md:h-4 mr-1.5" /> Re-roll
                 </Button>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-600">
              <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 opacity-50" />
              </div>
              <h3 className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-400">Ready to create</h3>
              <p className="text-xs md:text-sm mt-2 px-6">Enter a prompt above to start dreaming</p>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: History Sidebar (Desktop) */}
      <div className="hidden lg:flex w-72 flex-shrink-0 border-l border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 flex-col transition-colors duration-300">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h3 className="font-semibold text-gray-700 dark:text-gray-300 flex items-center">
            <History className="w-4 h-4 mr-2" /> Recent
          </h3>
          <span className="text-xs text-gray-500">{history.length} items</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {history.length === 0 ? (
             <p className="text-sm text-gray-500 text-center mt-10">No recent history</p>
          ) : (
            history.map((img) => (
              <div 
                key={img.id} 
                onClick={() => handleApplyHistory(img)}
                className={`group relative aspect-square rounded-lg overflow-hidden border cursor-pointer transition-all ${currentImage?.id === img.id ? 'border-primary-500 ring-2 ring-primary-500/20' : 'border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600'}`}
              >
                <img src={img.url} alt="thumbnail" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                  <p className="text-xs text-gray-300 truncate w-full">{img.prompt}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* MOBILE HISTORY DRAWER */}
      {showMobileHistory && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileHistory(false)}></div>
          <div className="relative w-3/4 bg-white dark:bg-[#0F131F] h-full shadow-2xl p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg dark:text-white">Recent History</h3>
              <button onClick={() => setShowMobileHistory(false)} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {history.map((img) => (
                <div 
                  key={img.id} 
                  onClick={() => handleApplyHistory(img)}
                  className={`relative aspect-square rounded-lg overflow-hidden border cursor-pointer ${currentImage?.id === img.id ? 'border-primary-500 ring-2 ring-primary-500' : 'border-gray-200 dark:border-gray-700'}`}
                >
                  <img src={img.url} alt="thumbnail" className="w-full h-full object-cover" />
                </div>
              ))}
              {history.length === 0 && <p className="col-span-2 text-center text-gray-500 mt-4">No images yet.</p>}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};