class sceneGameOver extends Phaser.Scene {
    constructor() {
        super('sceneGameOver');
    }
 
    init(data) {
        this.finalScore = data.finalScore || 0;
    }
 
    create() {
        var cx = X_POSITION.CENTER;
        var cy = Y_POSITION.CENTER;
 
        // Background - pakai aset yang sudah dimuat di sceneMenu
        this.add.image(cx, cy, 'BGPlay');
 
        // Teks Game Over
        this.add.text(cx, cy - 200, 'GAME OVER', {
            fontFamily: 'Verdana, Arial',
            fontSize: '64px',
            color: '#ff0000',
            fontStyle: 'bold',
            stroke: '#000',
            strokeThickness: 6
        }).setOrigin(0.5).setDepth(10);
 
        // Skor Akhir
        this.add.text(cx, cy - 80, 'Skor Akhir: ' + this.finalScore, {
            fontFamily: 'Verdana, Arial',
            fontSize: '32px',
            color: '#ffffff',
            stroke: '#000',
            strokeThickness: 4
        }).setOrigin(0.5).setDepth(10);
 
        // Tombol kembali ke Menu - pakai aset ButtonPlay yang sudah ada
        let restartBtn = this.add.image(cx, cy + 80, 'ButtonPlay')
            .setOrigin(0.5)
            .setInteractive()
            .setDepth(10);
 
        // Event hover & klik
        restartBtn.on('pointerover', () => restartBtn.setTint(0x999999));
        restartBtn.on('pointerout', () => restartBtn.setTint(0xffffff));
        restartBtn.on('pointerdown', () => restartBtn.setTint(0x999999));
        restartBtn.on('pointerup', () => {
            restartBtn.setTint(0xffffff);
            if (snd_touch) snd_touch.play();
            this.scene.start('sceneMenu');
        });
    }
}
 
