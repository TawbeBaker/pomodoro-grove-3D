import React, { useState, useRef } from 'react';
import { assetManager } from '../utils/assets';
import './AssetImporter.css';

export const AssetImporter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const config = JSON.parse(text);

      // Validate the config structure
      if (!config.sprites || !config.sounds || !config.animations) {
        throw new Error('Invalid asset configuration file');
      }

      await assetManager.loadAssets(config);
      setImportStatus('Assets imported successfully!');

      // Reset after 3 seconds
      setTimeout(() => setImportStatus(''), 3000);
    } catch (error) {
      setImportStatus(`Import failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const downloadTemplate = () => {
    const template = {
      sprites: {
        'custom-tree': './assets/tree.png',
        'custom-flower': './assets/flower.png',
      },
      sounds: {
        'custom-study-start': './assets/study-start.mp3',
        'custom-grow': './assets/grow.wav',
      },
      animations: {
        'custom-float': {
          frames: ['./assets/float1.png', './assets/float2.png'],
          duration: 500,
          loop: true,
        },
      },
    };

    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'focus-grove-assets-template.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <button
        className="asset-import-button"
        onClick={() => setIsOpen(true)}
        title="Import custom assets"
      >
        🎨
      </button>

      {isOpen && (
        <div className="asset-importer-overlay" onClick={() => setIsOpen(false)}>
          <div className="asset-importer-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Import Custom Assets</h3>
            <p>
              Import custom sprites, sounds, and animations to personalize your Focus Grove.
              Place your asset files in the <code>public/assets/</code> folder.
            </p>

            <div className="asset-importer-actions">
              <button onClick={downloadTemplate} className="template-button">
                📥 Download Template
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileImport}
                style={{ display: 'none' }}
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className="import-button"
              >
                📁 Select Asset Config
              </button>
            </div>

            {importStatus && (
              <div className={`import-status ${importStatus.includes('failed') ? 'error' : 'success'}`}>
                {importStatus}
              </div>
            )}

            <div className="asset-importer-info">
              <h4>How to use:</h4>
              <ol>
                <li>Download the template JSON file</li>
                <li>Edit it to reference your custom assets</li>
                <li>Place your asset files in <code>public/assets/</code></li>
                <li>Import the modified JSON file</li>
              </ol>

              <p><strong>Note:</strong> Asset files should be placed in the public folder for web deployment.</p>
            </div>

            <button onClick={() => setIsOpen(false)} className="close-button">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};