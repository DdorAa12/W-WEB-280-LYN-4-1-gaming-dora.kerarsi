import Phaser from "phaser";

export default class Guard extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, patrolPath = [], speed = 150) {
        super(scene, x, y, "guard");
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.patrolPath = patrolPath;
        this.speed = speed;
        this.currentTarget = 0;
    }

    update() {
        if (this.patrolPath.length === 0) return;

        const target = this.patrolPath[this.currentTarget];
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        if (dist < 5) {
            this.currentTarget = (this.currentTarget + 1) % this.patrolPath.length;
            this.setVelocity(0);
        } else {
            this.setVelocity(dx*this.speed/dist, dy*this.speed/dist);
        }
    }
}
