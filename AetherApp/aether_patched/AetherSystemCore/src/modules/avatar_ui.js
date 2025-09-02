class AvatarUI {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.warn(`AvatarUI: Canvas ${canvasId} not found`);
      return;
    }
    this.ctx = this.canvas.getContext('2d');
  }
  render(state) {
    if (!this.ctx) return;
    this.ctx.fillStyle = '#1e1e1e';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    const radius = (Math.sin(Date.now() / 500) + 1) * 20 + 30;
    this.ctx.beginPath();
    this.ctx.arc(this.canvas.width / 2, this.canvas.height / 2, radius, 0, 2 * Math.PI);
    this.ctx.fillStyle = '#0b99ff';
    this.ctx.fill();
  }
}

module.exports = AvatarUI;
