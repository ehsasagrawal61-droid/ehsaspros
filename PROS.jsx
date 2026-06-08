import React, { useState, useRef, useEffect } from 'react';
import { Upload, Play, Settings, Home, FileVideo, Image, Wand2, Download, Plus, Trash2, Save, FolderOpen, MoreVertical, Sun, Moon, Grid3X3, List } from 'lucide-react';

const PROS = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [projects, setProjects] = useState([
    { id: 1, name: 'Sample Project', type: 'video', created: '2024-06-01', thumbnail: '🎬' }
  ]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [projectType, setProjectType] = useState('video');
  const fileInputRef = useRef(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [gridView, setGridView] = useState(true);

  // AI One-Click Creator State
  const [aiCreatorOpen, setAiCreatorOpen] = useState(false);
  const [aiCreatorStep, setAiCreatorStep] = useState(1);
  const [aiCreatorData, setAiCreatorData] = useState({
    files: [],
    style: 'cinematic',
    music: 'default',
    subtitles: false,
    language: 'en'
  });
  const [aiProcessing, setAiProcessing] = useState(false);

  const styles = [
    { name: 'Cinematic', icon: '🎬', id: 'cinematic' },
    { name: 'Anime', icon: '✨', id: 'anime' },
    { name: 'Gaming', icon: '🎮', id: 'gaming' },
    { name: 'Vlog', icon: '📱', id: 'vlog' },
    { name: 'Wedding', icon: '💍', id: 'wedding' },
    { name: 'Travel', icon: '✈️', id: 'travel' },
  ];

  const createProject = () => {
    if (newProjectName.trim()) {
      const newProject = {
        id: Date.now(),
        name: newProjectName,
        type: projectType,
        created: new Date().toLocaleDateString(),
        thumbnail: projectType === 'video' ? '🎬' : '🖼️'
      };
      setProjects([...projects, newProject]);
      setNewProjectName('');
      setShowNewProject(false);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const fileData = files.map(f => ({
      id: Date.now() + Math.random(),
      name: f.name,
      size: (f.size / 1024 / 1024).toFixed(2) + ' MB',
      type: f.type.split('/')[0],
      uploaded: new Date().toLocaleTimeString()
    }));
    setUploadedFiles([...uploadedFiles, ...fileData]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
    if (selectedProject?.id === id) setSelectedProject(null);
  };

  const startAiCreator = () => {
    setAiCreatorOpen(true);
    setAiCreatorStep(1);
  };

  const handleAiCreatorUpload = (e) => {
    const files = Array.from(e.target.files);
    const fileData = files.map(f => ({
      id: Date.now() + Math.random(),
      name: f.name,
      type: f.type.split('/')[0],
      file: f
    }));
    setAiCreatorData({ ...aiCreatorData, files: [...aiCreatorData.files, ...fileData] });
  };

  const processAiCreator = () => {
    setAiProcessing(true);
    setTimeout(() => {
      setAiProcessing(false);
      setAiCreatorStep(4);
    }, 3000);
  };

  const removeAiFile = (id) => {
    setAiCreatorData({
      ...aiCreatorData,
      files: aiCreatorData.files.filter(f => f.id !== id)
    });
  };

  return (
    <div className={`min-h-screen font-['Outfit'] transition-colors duration-300 ${
      darkMode ? 'bg-[#0a0e27]' : 'bg-[#f5f7ff]'
    }`}>
      {/* Header */}
      <header className={`border-b ${darkMode ? 'border-purple-900/30 bg-[#0f1535]' : 'border-purple-200 bg-white'} sticky top-0 z-40 backdrop-blur-lg bg-opacity-80`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              PROS
            </div>
            <span className={`text-xs font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'} tracking-widest`}>
              CREATIVE STUDIO
            </span>
          </div>
          
          <nav className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all ${
                darkMode ? 'bg-purple-900/20 text-purple-300 hover:bg-purple-900/40' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </nav>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-64 ${darkMode ? 'bg-[#0f1535] border-purple-900/30' : 'bg-white border-purple-200'} border-r min-h-screen p-6 flex flex-col`}>
          <nav className="space-y-2 flex-1">
            {[
              { icon: Home, label: 'Dashboard', id: 'dashboard' },
              { icon: FileVideo, label: 'Projects', id: 'projects' },
              { icon: Image, label: 'Editor', id: 'editor' },
              { icon: Wand2, label: 'AI Creator', id: 'ai-creator', highlight: true },
              { icon: Settings, label: 'Settings', id: 'settings' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'ai-creator') startAiCreator();
                  else setCurrentPage(item.id);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                  currentPage === item.id && item.id !== 'ai-creator'
                    ? darkMode ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : item.highlight
                    ? darkMode ? 'text-cyan-400 hover:bg-cyan-900/20' : 'text-cyan-600 hover:bg-cyan-100'
                    : darkMode ? 'text-purple-200 hover:bg-purple-900/20' : 'text-purple-700 hover:bg-purple-100'
                }`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                {item.highlight && <span className="ml-auto text-xs bg-cyan-500 px-2 py-1 rounded-full">NEW</span>}
              </button>
            ))}
          </nav>

          <div className={`pt-6 border-t ${darkMode ? 'border-purple-900/30' : 'border-purple-200'}`}>
            <p className={`text-xs font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'} mb-3 tracking-widest`}>QUICK STATS</p>
            <div className="space-y-3">
              <div className={`p-3 rounded-lg ${darkMode ? 'bg-purple-900/20' : 'bg-purple-100'}`}>
                <p className={`text-xs ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Projects</p>
                <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{projects.length}</p>
              </div>
              <div className={`p-3 rounded-lg ${darkMode ? 'bg-cyan-900/20' : 'bg-cyan-100'}`}>
                <p className={`text-xs ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Files</p>
                <p className={`text-2xl font-bold ${darkMode ? 'text-cyan-300' : 'text-cyan-900'}`}>{uploadedFiles.length}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Dashboard */}
          {currentPage === 'dashboard' && (
            <div className="p-8 max-w-7xl mx-auto">
              {/* Hero Section */}
              <div className={`mb-12 p-8 rounded-xl bg-gradient-to-br ${darkMode ? 'from-purple-900/40 to-pink-900/40 border border-purple-800/50' : 'from-purple-100 to-pink-100 border border-purple-300'}`}>
                <h1 className={`text-5xl font-black mb-3 ${darkMode ? 'text-white' : 'text-purple-900'}`}>
                  Welcome to PROS
                </h1>
                <p className={`text-lg mb-6 ${darkMode ? 'text-purple-200' : 'text-purple-700'}`}>
                  Professional creative studio for video, images, and AI-powered content creation
                </p>
                <button
                  onClick={startAiCreator}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
                >
                  🚀 Try AI One-Click Creator
                </button>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[
                  { icon: Plus, label: 'New Project', action: () => setShowNewProject(true) },
                  { icon: Upload, label: 'Upload Files', action: () => fileInputRef.current?.click() },
                  { icon: Wand2, label: 'AI Creator', action: startAiCreator },
                  { icon: FolderOpen, label: 'Browse Projects', action: () => setCurrentPage('projects') }
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={item.action}
                    className={`p-4 rounded-lg text-center transition-all ${
                      darkMode ? 'bg-purple-900/20 hover:bg-purple-900/40 text-purple-200' : 'bg-purple-100 hover:bg-purple-200 text-purple-700'
                    }`}
                  >
                    <item.icon size={32} className="mx-auto mb-2" />
                    <p className="font-medium text-sm">{item.label}</p>
                  </button>
                ))}
              </div>

              {/* Recent Projects */}
              <div>
                <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Recent Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.slice(0, 3).map(project => (
                    <div
                      key={project.id}
                      className={`group p-4 rounded-lg border transition-all cursor-pointer ${
                        darkMode ? 'bg-purple-900/20 border-purple-800/50 hover:border-purple-600' : 'bg-white border-purple-200 hover:border-purple-400'
                      }`}
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="text-6xl mb-3 group-hover:scale-110 transition-transform">{project.thumbnail}</div>
                      <h3 className={`font-bold mb-1 ${darkMode ? 'text-white' : 'text-purple-900'}`}>{project.name}</h3>
                      <p className={`text-xs ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{project.created}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Projects Page */}
          {currentPage === 'projects' && (
            <div className="p-8 max-w-7xl mx-auto">
              <div className="flex justify-between items-center mb-8">
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>All Projects</h1>
                <div className="flex gap-2">
                  <button
                    onClick={() => setGridView(!gridView)}
                    className={`p-2 rounded-lg ${darkMode ? 'bg-purple-900/20 text-purple-300 hover:bg-purple-900/40' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'}`}
                  >
                    {gridView ? <List size={18} /> : <Grid3X3 size={18} />}
                  </button>
                  <button
                    onClick={() => setShowNewProject(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-bold hover:shadow-lg transition-all"
                  >
                    + New Project
                  </button>
                </div>
              </div>

              {gridView ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map(project => (
                    <div
                      key={project.id}
                      className={`group p-6 rounded-lg border transition-all ${
                        darkMode ? 'bg-purple-900/20 border-purple-800/50 hover:border-purple-600' : 'bg-white border-purple-200 hover:border-purple-400'
                      }`}
                    >
                      <div className="text-7xl mb-4 group-hover:scale-110 transition-transform">{project.thumbnail}</div>
                      <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-purple-900'}`}>{project.name}</h3>
                      <p className={`text-sm mb-4 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{project.created}</p>
                      <div className="flex gap-2">
                        <button className={`flex-1 py-2 rounded-lg font-medium transition-all ${darkMode ? 'bg-cyan-600 text-white hover:bg-cyan-700' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                          <Play size={16} className="inline mr-2" />Edit
                        </button>
                        <button
                          onClick={() => deleteProject(project.id)}
                          className={`py-2 px-4 rounded-lg transition-all ${darkMode ? 'bg-red-900/20 text-red-400 hover:bg-red-900/40' : 'bg-red-100 text-red-600 hover:bg-red-200'}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`space-y-3 ${darkMode ? 'divide-purple-900/30' : 'divide-purple-200'} divide-y`}>
                  {projects.map(project => (
                    <div key={project.id} className={`p-4 flex items-center justify-between rounded-lg ${darkMode ? 'hover:bg-purple-900/20' : 'hover:bg-purple-50'}`}>
                      <div className="flex items-center gap-4">
                        <span className="text-4xl">{project.thumbnail}</span>
                        <div>
                          <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{project.name}</h3>
                          <p className={`text-sm ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{project.created}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 rounded-lg font-medium bg-cyan-600 text-white hover:bg-cyan-700">Edit</button>
                        <button onClick={() => deleteProject(project.id)} className={`px-4 py-2 rounded-lg ${darkMode ? 'text-red-400 hover:bg-red-900/20' : 'text-red-600 hover:bg-red-100'}`}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Editor Page */}
          {currentPage === 'editor' && (
            <div className="p-8 max-w-7xl mx-auto">
              <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Video/Image Editor</h1>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Canvas Area */}
                <div className="lg:col-span-2">
                  <div className={`aspect-video rounded-lg border-2 border-dashed ${darkMode ? 'border-purple-600/50 bg-purple-900/20' : 'border-purple-400 bg-purple-50'} flex items-center justify-center`}>
                    <div className="text-center">
                      <Play size={48} className={darkMode ? 'text-purple-400 mx-auto mb-2' : 'text-purple-600 mx-auto mb-2'} />
                      <p className={darkMode ? 'text-purple-300' : 'text-purple-700'}>Select a project to start editing</p>
                    </div>
                  </div>
                </div>

                {/* Tools Panel */}
                <div className={`p-6 rounded-lg ${darkMode ? 'bg-purple-900/20 border border-purple-800/50' : 'bg-purple-50 border border-purple-200'}`}>
                  <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Editor Tools</h3>
                  <div className="space-y-3">
                    {[
                      '✨ Effects',
                      '🎵 Audio Tracks',
                      '🎬 Transitions',
                      '📝 Text & Titles',
                      '🎨 Color Grade',
                      '⚙️ Advanced Settings'
                    ].map((tool, i) => (
                      <button
                        key={i}
                        className={`w-full p-3 rounded-lg text-left font-medium transition-all ${
                          darkMode ? 'bg-purple-800/30 text-purple-200 hover:bg-purple-800/60' : 'bg-white text-purple-700 hover:bg-purple-100'
                        }`}
                      >
                        {tool}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings Page */}
          {currentPage === 'settings' && (
            <div className="p-8 max-w-4xl mx-auto">
              <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Settings</h1>
              
              <div className="space-y-6">
                {[
                  { title: 'Export Settings', desc: 'Video format, quality, resolution' },
                  { title: 'Workspace', desc: 'Theme, layout, performance' },
                  { title: 'Cloud & Storage', desc: 'Backup location, sync settings' },
                  { title: 'AI Features', desc: 'API keys, AI model preferences' },
                  { title: 'Account', desc: 'Profile, billing, preferences' }
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-6 rounded-lg border cursor-pointer transition-all ${
                      darkMode ? 'bg-purple-900/20 border-purple-800/50 hover:border-purple-600' : 'bg-white border-purple-200 hover:border-purple-400'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{item.title}</h3>
                        <p className={`text-sm ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{item.desc}</p>
                      </div>
                      <MoreVertical size={20} className={darkMode ? 'text-purple-400' : 'text-purple-600'} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* New Project Modal */}
      {showNewProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className={`p-8 rounded-xl max-w-md w-full ${darkMode ? 'bg-[#0f1535]' : 'bg-white'}`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Create New Project</h2>
            
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Project name"
              className={`w-full mb-4 px-4 py-3 rounded-lg border ${
                darkMode ? 'bg-purple-900/20 border-purple-800 text-white placeholder-purple-400' : 'bg-white border-purple-300 text-purple-900 placeholder-purple-500'
              }`}
            />

            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className={`w-full mb-6 px-4 py-3 rounded-lg border ${
                darkMode ? 'bg-purple-900/20 border-purple-800 text-white' : 'bg-white border-purple-300 text-purple-900'
              }`}
            >
              <option value="video">📹 Video Project</option>
              <option value="image">🖼️ Image Project</option>
            </select>

            <div className="flex gap-3">
              <button
                onClick={createProject}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all"
              >
                Create
              </button>
              <button
                onClick={() => setShowNewProject(false)}
                className={`flex-1 py-3 rounded-lg font-bold ${darkMode ? 'bg-purple-900/20 text-purple-200 hover:bg-purple-900/40' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI One-Click Creator Modal */}
      {aiCreatorOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-[#0f1535]' : 'bg-white'}`}>
            {/* Header */}
            <div className={`sticky top-0 p-8 border-b ${darkMode ? 'border-purple-900/30 bg-[#0f1535]' : 'border-purple-200 bg-white'}`}>
              <div className="flex justify-between items-center">
                <div>
                  <h2 className={`text-3xl font-black ${darkMode ? 'text-white' : 'text-purple-900'}`}>AI One-Click Creator</h2>
                  <p className={`text-sm ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Step {aiCreatorStep} of 4</p>
                </div>
                <button
                  onClick={() => setAiCreatorOpen(false)}
                  className={`p-2 rounded-lg ${darkMode ? 'hover:bg-purple-900/40' : 'hover:bg-purple-100'}`}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-8">
              {/* Step 1: Upload Files */}
              {aiCreatorStep === 1 && (
                <div>
                  <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Step 1: Upload Your Media</h3>
                  <div
                    onClick={() => document.getElementById('ai-file-input')?.click()}
                    className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
                      darkMode ? 'border-purple-600/50 hover:border-purple-400 bg-purple-900/10' : 'border-purple-400 hover:border-purple-600 bg-purple-50'
                    }`}
                  >
                    <Upload size={48} className={`mx-auto mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                    <p className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Drag or click to upload</p>
                    <p className={`text-sm ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>MP4, MOV, PNG, JPG, GIF supported</p>
                  </div>
                  <input
                    id="ai-file-input"
                    type="file"
                    multiple
                    onChange={handleAiCreatorUpload}
                    accept="video/*,image/*"
                    className="hidden"
                  />

                  {aiCreatorData.files.length > 0 && (
                    <div className="mt-6">
                      <h4 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Uploaded Files ({aiCreatorData.files.length})</h4>
                      <div className="space-y-2">
                        {aiCreatorData.files.map(file => (
                          <div key={file.id} className={`flex justify-between items-center p-3 rounded-lg ${darkMode ? 'bg-purple-900/20' : 'bg-purple-100'}`}>
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{file.type === 'video' ? '🎬' : '🖼️'}</span>
                              <span className={darkMode ? 'text-white' : 'text-purple-900'}>{file.name}</span>
                            </div>
                            <button
                              onClick={() => removeAiFile(file.id)}
                              className={`p-1 rounded ${darkMode ? 'hover:bg-red-900/40 text-red-400' : 'hover:bg-red-100 text-red-600'}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setAiCreatorStep(2)}
                    disabled={aiCreatorData.files.length === 0}
                    className={`w-full mt-6 py-3 rounded-lg font-bold transition-all ${
                      aiCreatorData.files.length > 0
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-600/50'
                        : darkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-300 text-gray-500'
                    }`}
                  >
                    Continue to Style Selection →
                  </button>
                </div>
              )}

              {/* Step 2: Style Selection */}
              {aiCreatorStep === 2 && (
                <div>
                  <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Step 2: Choose Your Style</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {styles.map(style => (
                      <button
                        key={style.id}
                        onClick={() => setAiCreatorData({ ...aiCreatorData, style: style.id })}
                        className={`p-6 rounded-lg text-center transition-all border-2 ${
                          aiCreatorData.style === style.id
                            ? darkMode ? 'border-cyan-500 bg-cyan-900/30' : 'border-cyan-500 bg-cyan-100'
                            : darkMode ? 'border-purple-800/50 hover:border-purple-600' : 'border-purple-200 hover:border-purple-400'
                        }`}
                      >
                        <div className="text-4xl mb-2">{style.icon}</div>
                        <p className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{style.name}</p>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className={`block font-bold mb-2 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Background Music</label>
                      <select
                        value={aiCreatorData.music}
                        onChange={(e) => setAiCreatorData({ ...aiCreatorData, music: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          darkMode ? 'bg-purple-900/20 border-purple-800 text-white' : 'bg-white border-purple-300 text-purple-900'
                        }`}
                      >
                        <option value="default">Default Background Music</option>
                        <option value="energetic">Energetic</option>
                        <option value="cinematic">Cinematic</option>
                        <option value="chill">Chill</option>
                        <option value="upbeat">Upbeat</option>
                      </select>
                    </div>

                    <label className={`flex items-center gap-3 cursor-pointer ${darkMode ? 'text-white' : 'text-purple-900'}`}>
                      <input
                        type="checkbox"
                        checked={aiCreatorData.subtitles}
                        onChange={(e) => setAiCreatorData({ ...aiCreatorData, subtitles: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <span className="font-bold">Add Auto-Generated Subtitles</span>
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setAiCreatorStep(1)}
                      className={`flex-1 py-3 rounded-lg font-bold ${darkMode ? 'bg-purple-900/20 text-purple-200 hover:bg-purple-900/40' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setAiCreatorStep(3)}
                      className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all"
                    >
                      Continue to Review →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Review & Generate */}
              {aiCreatorStep === 3 && (
                <div>
                  <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Step 3: Review & Generate</h3>
                  
                  <div className={`p-6 rounded-lg mb-6 ${darkMode ? 'bg-purple-900/20 border border-purple-800/50' : 'bg-purple-50 border border-purple-200'}`}>
                    <h4 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Your Settings</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-purple-400' : 'text-purple-600'}>Media Files:</span>
                        <span className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{aiCreatorData.files.length} files</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-purple-400' : 'text-purple-600'}>Style:</span>
                        <span className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{aiCreatorData.style.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-purple-400' : 'text-purple-600'}>Music:</span>
                        <span className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{aiCreatorData.music}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-purple-400' : 'text-purple-600'}>Subtitles:</span>
                        <span className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{aiCreatorData.subtitles ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                  </div>

                  <div className={`p-6 rounded-lg mb-6 ${darkMode ? 'bg-cyan-900/20 border border-cyan-800/50' : 'bg-cyan-50 border border-cyan-200'}`}>
                    <p className={`font-bold mb-2 ${darkMode ? 'text-cyan-300' : 'text-cyan-900'}`}>✨ What You'll Get</p>
                    <ul className={`text-sm space-y-1 ${darkMode ? 'text-cyan-200' : 'text-cyan-800'}`}>
                      <li>✓ Professionally edited video</li>
                      <li>✓ Auto-synced background music</li>
                      <li>✓ Color grading & effects</li>
                      <li>✓ Auto-generated subtitles</li>
                      <li>✓ Ready-to-post thumbnail</li>
                    </ul>
                  </div>

                  <button
                    onClick={processAiCreator}
                    disabled={aiProcessing}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50"
                  >
                    {aiProcessing ? '🔄 Processing Your Video...' : '🚀 Generate My Video'}
                  </button>

                  {aiProcessing && (
                    <div className={`mt-6 p-6 rounded-lg text-center ${darkMode ? 'bg-purple-900/20' : 'bg-purple-50'}`}>
                      <div className="inline-block">
                        <div className="w-12 h-12 border-4 border-cyan-600 border-t-cyan-300 rounded-full animate-spin mb-3 mx-auto"></div>
                      </div>
                      <p className={`font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>Generating your video...</p>
                      <p className={`text-sm ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>This may take a few moments</p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 4: Success */}
              {aiCreatorStep === 4 && (
                <div className="text-center">
                  <div className="text-6xl mb-6 animate-bounce">✨</div>
                  <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-purple-900'}`}>Your Video is Ready!</h3>
                  <p className={`mb-8 ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>
                    Your AI-generated video has been created with professional editing, music sync, effects, and subtitles.
                  </p>

                  <div className={`p-6 rounded-lg mb-8 border-2 border-dashed ${darkMode ? 'border-cyan-600/50 bg-cyan-900/10' : 'border-cyan-400 bg-cyan-50'}`}>
                    <p className={`text-sm font-bold mb-4 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>OUTPUT FILE</p>
                    <p className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-purple-900'}`}>
                      ai_video_2024_cinematic.mp4
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>2.4 GB • 1080p • Ready to share</p>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                      <Download size={18} />
                      Download Video
                    </button>
                    <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all">
                      Save to Project
                    </button>
                    <button
                      onClick={() => {
                        setAiCreatorOpen(false);
                        setAiCreatorStep(1);
                        setAiCreatorData({ files: [], style: 'cinematic', music: 'default', subtitles: false, language: 'en' });
                      }}
                      className={`w-full py-3 rounded-lg font-bold ${darkMode ? 'bg-purple-900/20 text-purple-200 hover:bg-purple-900/40' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}
                    >
                      Create Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileUpload}
        accept="video/*,image/*,audio/*"
        className="hidden"
      />
    </div>
  );
};

export default PROS;