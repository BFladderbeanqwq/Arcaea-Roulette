const { createApp } = Vue;

createApp({
    data() {
        return {
            // 歌曲列表 - 7首歌，其中一首是危险的
            songs: [
                {
                    name: 'Xterfusion',
                    composer: 'REDALiCE × t+pazolite',
                    isDanger: true, // 这是"中弹"的歌曲
                    audioUrl: '', // 添加实际的音频URL
                    subtitle: '危险！这是中弹歌曲！'
                },
                {
                    name: 'ΛZΛLEΛ',
                    composer: 'ak+q × onoken',
                    isDanger: false,
                    audioUrl: '',
                    subtitle: '安全通过'
                },
                {
                    name: 'MARENYX',
                    composer: 'BlackY × Aoi',
                    isDanger: false,
                    audioUrl: '',
                    subtitle: '安全通过'
                },
                {
                    name: 'INFINITE DIMENSION',
                    composer: 'DJ Noriken × P*Light',
                    isDanger: false,
                    audioUrl: '',
                    subtitle: '安全通过'
                },
                {
                    name: 'Code:Oblivion',
                    composer: 'Kobaryo × Gram',
                    isDanger: false,
                    audioUrl: '',
                    subtitle: '安全通过'
                },
                {
                    name: 'zephyrlasting',
                    composer: 's-don × nitro (lowiro)',
                    isDanger: false,
                    audioUrl: '',
                    subtitle: '安全通过'
                },
                {
                    name: 'INCARNATOR₀₀',
                    composer: 'Silentroom × N²',
                    isDanger: false,
                    audioUrl: '',
                    subtitle: '安全通过'
                }
            ],
            isSpinning: false, // 是否正在抽取
            selectedIndex: null, // 选中的歌曲索引
            result: null, // 结果信息
            buttonText: '开始抽取' // 按钮文字
        };
    },
    methods: {
        // 开始抽取
        spin() {
            if (this.isSpinning) return;
            
            // 重置状态
            this.isSpinning = true;
            this.result = null;
            this.selectedIndex = null;
            
            // 随机选择一个结果
            const targetIndex = Math.floor(Math.random() * this.songs.length);
            
            // 开始随机高亮动画
            this.randomHighlight();
            
            // 3秒后停止并显示结果
            setTimeout(() => {
                this.isSpinning = false;
                this.selectedIndex = targetIndex;
                this.showResult(targetIndex);
            }, 3000);
        },
        
        // 随机高亮效果
        randomHighlight() {
            if (!this.isSpinning) return;
            
            // 随机选择一个卡片高亮
            this.selectedIndex = Math.floor(Math.random() * this.songs.length);
            
            // 每80ms切换一次
            setTimeout(() => {
                this.randomHighlight();
            }, 80);
        },
        
        // 显示结果
        showResult(index) {
            const selectedSong = this.songs[index];
            this.result = { ...selectedSong };
            
            // 播放对应的歌曲
            this.playAudio(selectedSong);
            
            // 如果中弹，添加额外的视觉效果
            if (selectedSong.isDanger) {
                this.triggerDangerEffect();
            }
        },
        
        // 播放音频
        playAudio(song) {
            const audio = this.$refs.audioPlayer;
            
            // 如果有实际的音频URL，播放它
            if (song.audioUrl) {
                audio.src = song.audioUrl;
                audio.play().catch(err => {
                    console.log('音频播放失败:', err);
                });
            } else {
                console.log('播放:', song.name);
                // 这里可以添加默认音效或提示音
            }
        },
        
        // 音频播放结束
        onAudioEnded() {
            console.log('歌曲播放完毕');
            this.buttonText = '再来一次';
        },
        
        // 触发危险效果
        triggerDangerEffect() {
            // 添加屏幕震动效果
            document.body.style.animation = 'shake 0.5s ease';
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 500);
            
            // 添加红色闪烁效果
            this.createFlashEffect();
        },
        
        // 创建闪烁效果
        createFlashEffect() {
            const flash = document.createElement('div');
            flash.style.position = 'fixed';
            flash.style.top = '0';
            flash.style.left = '0';
            flash.style.width = '100%';
            flash.style.height = '100%';
            flash.style.background = 'rgba(255, 0, 85, 0.3)';
            flash.style.pointerEvents = 'none';
            flash.style.zIndex = '9999';
            flash.style.animation = 'flashEffect 0.5s ease';
            
            document.body.appendChild(flash);
            
            setTimeout(() => {
                document.body.removeChild(flash);
            }, 500);
        }
    },
    mounted() {
        // 添加闪烁动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes flashEffect {
                0%, 100% { opacity: 0; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        console.log('Arcaea 赛博轮盘赌已加载');
        console.log('歌曲列表:', this.songs.map((s, i) => `${i}: ${s.name} ${s.isDanger ? '(危险)' : ''}`));
    }
}).mount('#app');
