const NewGameDrawing = (() => {
  const W = 800;
  const H = 480;

  function panel(ctx, x, y, w, h, color, radius = 12, border) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = color;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function label(ctx, text, x, y, size = 18, color = '#eff7ff', align = 'center', weight = 700) {
    ctx.font = `${weight} ${size}px system-ui, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function backdrop(ctx, from, to) {
    const fill = ctx.createLinearGradient(0, 0, W, H);
    fill.addColorStop(0, from);
    fill.addColorStop(1, to);
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, W, H);
  }

  function disk(ctx, x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function button(ctx, text, x, y, w, h, active = true) {
    panel(ctx, x, y, w, h, active ? '#245477' : '#203342', 8, active ? '#66b6d6' : '#354f61');
    label(ctx, text, x + w / 2, y + h / 2, 17, active ? '#f5fbff' : '#a6b8c5');
  }

  return { W, H, panel, label, backdrop, disk, button };
})();
