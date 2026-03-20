// Eco AR Experience Game Logic

class EcoARGame {
    constructor() {
        this.score = {
            treesPlanted: 0,
            itemsRecycled: 0,
            pollutionCleaned: 0,
            totalScore: 0
        };

        this.gameState = {
            currentTreeStage: 'seed',
            trashItemsRemaining: 4,
            recyclingProgress: 0,
            isGameInitialized: false
        };

        this.educationalContent = {
            trees: {
                title: "Tree Planting Benefits",
                description: "Trees absorb CO2, produce oxygen, prevent soil erosion, and provide habitat for wildlife. A single mature tree can absorb 22kg of CO2 per year!"
            },
            pollution: {
                title: "Pollution Cleanup Impact",
                description: "Removing pollution protects ecosystems, improves air and water quality, and creates healthier environments for all living beings."
            },
            renewable: {
                title: "Renewable Energy Facts",
                description: "Solar panels can reduce electricity bills by 90%. Wind turbines can power 1,400 homes each. Renewable energy is infinite and clean!"
            },
            wildlife: {
                title: "Wildlife Conservation",
                description: "Protecting wildlife maintains ecosystem balance. Tigers help control herbivore populations, while elephants create water holes that other animals use."
            },
            recycling: {
                title: "Recycling Benefits",
                description: "Recycling reduces waste in landfills, conserves natural resources, and saves energy. Recycling 1 ton of paper saves 17 trees!"
            }
        };

        this.achievements = [
            { id: 'first_tree', name: 'Green Thumb', description: 'Plant your first tree', unlocked: false },
            { id: 'clean_environment', name: 'Eco Warrior', description: 'Clean up all pollution', unlocked: false },
            { id: 'recycling_master', name: 'Recycling Master', description: 'Sort all recyclables correctly', unlocked: false },
            { id: 'energy_expert', name: 'Energy Expert', description: 'Learn about renewable energy', unlocked: false },
            { id: 'wildlife_protector', name: 'Wildlife Protector', description: 'Learn about conservation', unlocked: false }
        ];

        this.sounds = {};
        this.selectedItem = null;
        this.init();
    }

    init() {
        console.log('Initializing Eco AR Experience...');
        this.setupEventListeners();
        this.loadSounds();
        this.startLoadingSequence();
    }

    startLoadingSequence() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            const gameUI = document.getElementById('game-ui');
            loadingScreen.style.opacity = '0';
            loadingScreen.style.transition = 'opacity 1s ease';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                gameUI.style.display = 'block';
                this.gameState.isGameInitialized = true;
                this.updateActivityPanel('Ready to start!', 'Point your camera at AR markers to begin the eco experience.');
                console.log('AR Game initialized successfully!');
            }, 1000);
        }, 3000);
    }

    setupEventListeners() {
        document.getElementById('reset-game')?.addEventListener('click', () => this.resetGame());
        document.getElementById('help-btn')?.addEventListener('click', () => this.showHelp());
        document.getElementById('fullscreen-btn')?.addEventListener('click', () => this.toggleFullscreen());
        document.getElementById('close-info')?.addEventListener('click', () => this.hideInfoPanel());

        const scene = document.getElementById('ar-scene');
        if (scene) {
            scene.addEventListener('loaded', () => {
                this.setupARInteractions();
            });
        }
        this.setupMarkerDetection();
    }

    setupMarkerDetection() {
        const treeMarker = document.getElementById('tree-marker');
        if (treeMarker) {
            treeMarker.addEventListener('markerFound', () => {
                this.updateActivityPanel('Tree Planting', 'Click the green button to plant and grow your tree!');
                this.updateProgress(20);
            });
            treeMarker.addEventListener('markerLost', () => {
                this.updateActivityPanel('Marker Lost', 'Point camera at AR marker to continue.');
            });
        }
        const pollutionMarker = document.getElementById('pollution-marker');
        if (pollutionMarker) {
            pollutionMarker.addEventListener('markerFound', () => {
                this.updateActivityPanel('Pollution Cleanup', 'Click on trash items to clean up the environment!');
                this.updateProgress(40);
            });
        }
        const energyMarker = document.getElementById('energy-marker');
        if (energyMarker) {
            energyMarker.addEventListener('markerFound', () => {
                this.updateActivityPanel('Renewable Energy', 'Explore solar and wind power! Click INFO to learn more.');
                this.updateProgress(60);
            });
        }
        const wildlifeMarker = document.getElementById('wildlife-marker');
        if (wildlifeMarker) {
            wildlifeMarker.addEventListener('markerFound', () => {
                this.updateActivityPanel('Wildlife Conservation', 'Learn about protecting endangered species!');
                this.updateProgress(80);
            });
        }
        const recyclingMarker = document.getElementById('recycling-marker');
        if (recyclingMarker) {
            recyclingMarker.addEventListener('markerFound', () => {
                this.updateActivityPanel('Recycling Education', 'Drag items to the correct recycling bins!');
                this.updateProgress(100);
            });
        }
    }

    setupARInteractions() {
        const plantButton = document.getElementById('plant-button');
        if (plantButton) {
            plantButton.addEventListener('click', () => this.plantTree());
        }
        const trashItems = document.querySelectorAll('.trash-item');
        trashItems.forEach((item) => {
            item.addEventListener('click', () => this.cleanupTrash(item));
        });
        const energyInfoBtn = document.getElementById('energy-info-btn');
        if (energyInfoBtn) {
            energyInfoBtn.addEventListener('click', () => this.showInfo('renewable'));
        }
        const wildlifeInteract = document.getElementById('wildlife-interact');
        if (wildlifeInteract) {
            wildlifeInteract.addEventListener('click', () => this.showInfo('wildlife'));
        }
        this.setupRecyclingGame();
    }

    plantTree() {
        const stages = ['seed', 'sapling', 'young-tree', 'mature-tree'];
        const currentIndex = stages.indexOf(this.gameState.currentTreeStage);
        const plantButton = document.getElementById('plant-button');
        if (currentIndex < stages.length - 1) {
            const currentStage = document.getElementById(this.gameState.currentTreeStage);
            if (currentStage) currentStage.setAttribute('visible', 'false');
            const nextStage = stages[currentIndex + 1];
            this.gameState.currentTreeStage = nextStage;
            const nextStageElement = document.getElementById(nextStage);
            if (nextStageElement) nextStageElement.setAttribute('visible', 'true');
            this.score.treesPlanted++;
            this.score.totalScore += 25;
            this.updateScoreDisplay();
            this.playSound('plant');
            if (this.score.treesPlanted === 1) {
                this.unlockAchievement('first_tree');
                this.showInfo('trees');
            }
            this.createParticleEffect(plantButton);
            if (nextStage === 'mature-tree') {
                this.updateActivityPanel('Tree Complete!', 'Your tree is fully grown! Great job protecting the environment.');
                this.unlockAchievement('first_tree');
            } else {
                this.updateActivityPanel('Tree Growing', `Your tree is now a ${nextStage.replace('-', ' ')}! Click again to continue growing.`);
            }
        }
    }

    cleanupTrash(trashItem) {
        trashItem.setAttribute('animation__fadeout', 'property: opacity; to: 0; dur: 500');
        trashItem.setAttribute('animation__shrink', 'property: scale; to: 0.1 0.1 0.1; dur: 500');
        setTimeout(() => {
            trashItem.setAttribute('visible', 'false');
        }, 500);
        this.gameState.trashItemsRemaining--;
        this.score.pollutionCleaned++;
        this.score.totalScore += 15;
        this.updateScoreDisplay();
        this.playSound('cleanup');
        this.createParticleEffect(trashItem);
        const progressText = document.getElementById('cleanup-progress');
        if (progressText) {
            if (this.gameState.trashItemsRemaining > 0) {
                progressText.setAttribute('value', `${this.gameState.trashItemsRemaining} items left to clean!`);
                progressText.setAttribute('color', '#FF8C00');
            } else {
                progressText.setAttribute('value', 'Environment cleaned! Well done!');
                progressText.setAttribute('color', '#32CD32');
                const cleanEnvironment = document.getElementById('clean-environment');
                if (cleanEnvironment) cleanEnvironment.setAttribute('visible', 'true');
                this.unlockAchievement('clean_environment');
                this.showInfo('pollution');
            }
        }
    }

    setupRecyclingGame() {
        const recyclableItems = document.querySelectorAll('.recyclable-item');
        const recyclingBins = document.querySelectorAll('.recycle-bin');
        recyclableItems.forEach(item => {
            item.addEventListener('click', () => {
                const itemType = item.getAttribute('data-type');
                this.selectRecyclableItem(item, itemType);
            });
        });
        recyclingBins.forEach(bin => {
            bin.addEventListener('click', () => {
                const binType = bin.getAttribute('data-type');
                this.selectRecyclingBin(bin, binType);
            });
        });
    }

    selectRecyclableItem(item, itemType) {
        item.setAttribute('animation__highlight', 'property: scale; to: 1.2 1.2 1.2; dur: 300; dir: alternate; loop: true');
        this.selectedItem = { element: item, type: itemType };
        this.updateActivityPanel('Item Selected', `You picked up a ${itemType} item. Click the correct bin!`);
    }

    selectRecyclingBin(bin, binType) {
        if (this.selectedItem) {
            if (this.selectedItem.type === binType) {
                this.selectedItem.element.setAttribute('visible', 'false');
                this.selectedItem.element.removeAttribute('animation__highlight');
                this.score.itemsRecycled++;
                this.score.totalScore += 20;
                this.updateScoreDisplay();
                bin.setAttribute('animation__success', 'property: scale; to: 1.2 1.2 1.2; dur: 200; dir: alternate; loop: 2');
                this.playSound('success');
                this.createParticleEffect(bin);
                this.updateActivityPanel('Correct!', 'Great recycling! Keep going!');
                const remainingItems = document.querySelectorAll('.recyclable-item[visible="true"]');
                if (remainingItems.length === 0) {
                    this.unlockAchievement('recycling_master');
                    this.showInfo('recycling');
                }
            } else {
                bin.setAttribute('animation__error', 'property: rotation; to: 5 0 0; dur: 100; dir: alternate; loop: 4');
                this.updateActivityPanel('Try Again', `That's not the right bin for ${this.selectedItem.type}!`);
                this.selectedItem.element.removeAttribute('animation__highlight');
            }
            this.selectedItem = null;
        }
    }

    updateScoreDisplay() {
        document.getElementById('trees-planted').textContent = this.score.treesPlanted;
        document.getElementById('items-recycled').textContent = this.score.itemsRecycled;
        document.getElementById('pollution-cleaned').textContent = this.score.pollutionCleaned;
        document.getElementById('total-score').textContent = this.score.totalScore;
    }

    updateActivityPanel(title, instruction) {
        const activityTitle = document.getElementById('current-activity');
        const activityInstruction = document.getElementById('activity-instruction');
        if (activityTitle) activityTitle.textContent = title;
        if (activityInstruction) activityInstruction.textContent = instruction;
    }

    updateProgress(percentage) {
        const progressFill = document.getElementById('progress-fill');
        if (progressFill) {
            progressFill.style.width = percentage + '%';
        }
    }

    showInfo(topic) {
        const infoPanel = document.getElementById('info-panel');
        const infoTitle = document.getElementById('info-title');
        const infoDescription = document.getElementById('info-description');
        const content = this.educationalContent[topic];
        if (content && infoTitle && infoDescription) {
            infoTitle.textContent = content.title;
            infoDescription.textContent = content.description;
            infoPanel.style.display = 'block';
            if (topic === 'renewable') this.unlockAchievement('energy_expert');
            if (topic === 'wildlife') this.unlockAchievement('wildlife_protector');
        }
    }

    hideInfoPanel() {
        const infoPanel = document.getElementById('info-panel');
        if (infoPanel) infoPanel.style.display = 'none';
    }

    unlockAchievement(achievementId) {
        const achievement = this.achievements.find(a => a.id === achievementId);
        if (achievement && !achievement.unlocked) {
            achievement.unlocked = true;
            this.showAchievement(achievement);
        }
    }

    showAchievement(achievement) {
        const achievementEl = document.createElement('div');
        achievementEl.className = 'achievement';
        achievementEl.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">🏆</span>
                <div>
                    <div style="font-weight: bold;">${achievement.name}</div>
                    <div style="font-size: 12px; opacity: 0.8;">${achievement.description}</div>
                </div>
            </div>
        `;
        document.body.appendChild(achievementEl);
        setTimeout(() => {
            achievementEl.remove();
        }, 3000);
        this.playSound('success');
    }

    createParticleEffect(element) {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            document.body.appendChild(particle);
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }
    }

    loadSounds() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.sounds = {
            plant: this.createTone(220, 0.3, 'sine'),
            cleanup: this.createTone(330, 0.2, 'square'),
            success: this.createTone(440, 0.5, 'sine')
        };
    }

    createTone(frequency, duration, type = 'sine') {
        return () => {
            if (this.audioContext) {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                oscillator.frequency.value = frequency;
                oscillator.type = type;
                gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + duration);
            }
        };
    }

    playSound(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName]();
        }
    }

    resetGame() {
        this.score = {
            treesPlanted: 0,
            itemsRecycled: 0,
            pollutionCleaned: 0,
            totalScore: 0
        };
        this.gameState = {
            currentTreeStage: 'seed',
            trashItemsRemaining: 4,
            recyclingProgress: 0,
            isGameInitialized: true
        };
        this.achievements.forEach(achievement => {
            achievement.unlocked = false;
        });
        this.updateScoreDisplay();
        this.updateProgress(0);
        this.updateActivityPanel('Game Reset', 'Point camera at AR markers to restart the experience!');
        this.hideInfoPanel();
        console.log('Game reset completed!');
    }

    showHelp() {
        const helpContent = {
            title: "How to Play Eco AR",
            description: `
                🎯 OBJECTIVES:
                • Plant and grow virtual trees
                • Clean up environmental pollution
                • Learn about renewable energy
                • Discover wildlife conservation
                • Practice proper recycling

                📱 HOW TO PLAY:
                1. Allow camera access when prompted
                2. Point camera at AR markers (print or display on screen)
                3. Click on interactive elements in AR
                4. Complete activities to earn points
                5. Unlock achievements and learn facts!

                🏆 SCORING:
                • Tree planted: +25 points
                • Pollution cleaned: +15 points
                • Correct recycling: +20 points

                🎮 CONTROLS:
                • 🔄 Reset - Start over
                • ❓ Help - Show this guide
                • 🔍 Fullscreen - Expand view
            `
        };
        const infoTitle = document.getElementById('info-title');
        const infoDescription = document.getElementById('info-description');
        const infoPanel = document.getElementById('info-panel');
        if (infoTitle && infoDescription && infoPanel) {
            infoTitle.textContent = helpContent.title;
            infoDescription.textContent = helpContent.description;
            infoPanel.style.display = 'block';
        }
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen not supported:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Global functions for AR interactions
function initializeARExperience() {
    setTimeout(() => {
        window.ecoARGame = new EcoARGame();
        console.log('Eco AR Experience loaded successfully!');
    }, 100);
}

function handleMarkerFound(markerId) {
    if (window.ecoARGame) {
        console.log(`Marker found: ${markerId}`);
    }
}

function handleMarkerLost(markerId) {
    if (window.ecoARGame) {
        console.log(`Marker lost: ${markerId}`);
    }
}

// Export for module use if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EcoARGame;
}
