export default class DialogueManager {
    constructor(scene) {
        this.scene = scene;
        this.queue = [];
        this.isShowing = false;

        this.container = null;
        this.followTarget = null;
        this.offsetX = -110;
        this.offsetY = -120;
    }

    /**
     * Ajoute un dialogue à la queue
     */
    show(text, target, duration = 3000) {
        this.queue.push({ text, target, duration });
        if (!this.isShowing) {
            this._next();
        }
    }

    /**
     * Affiche le prochain dialogue
     */
    _next() {
        if (this.queue.length === 0) {
            this.isShowing = false;
            return;
        }

        this.isShowing = true;
        const { text, target, duration } = this.queue.shift();

        this.hide();

        this.followTarget = target;

        const style = {
            fontSize: "18px",
            color: "#000",
            wordWrap: { width: 200 }
        };

        const bubble = this.scene.add.graphics();
        bubble.fillStyle(0xffffff, 1);
        bubble.fillRoundedRect(0, 0, 220, 60, 12);
        bubble.lineStyle(2, 0x000000, 1);
        bubble.strokeRoundedRect(0, 0, 220, 60, 12);

        const activeText = this.scene.add.text(10, 10, text, style).setOrigin(0, 0);

        this.container = this.scene.add.container(0, 0, [bubble, activeText]);

        this.scene.time.delayedCall(duration, () => {
            this.hide();
            this._next(); // passe au suivant
        });
    }

    /**
     * Détruit la bulle active
     */
    hide() {
        if (this.container) {
            this.container.destroy();
            this.container = null;
        }
        this.followTarget = null;
    }

    /**
     * Update la position de la bulle (si attachée à une entité)
     */
    update() {
        if (this.container && this.followTarget) {
            this.container.x = this.followTarget.x + this.offsetX;
            this.container.y = this.followTarget.y + this.offsetY;
        }
    }
}
