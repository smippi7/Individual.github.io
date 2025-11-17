const links = {
  lb7: 'https://smippi7.github.io/Magic-ball.github.io/',
  lb8: 'https://smippi7.github.io/bigger-number.github.io',
  lb9: 'https://smippi7.github.io/21-game.github.io',
  lb10: 'https://smippi7.github.io/casino.github.io'
};

document.querySelectorAll('.card').forEach(card => {
  card.onclick = () => {
    const key = card.dataset.link;
    if (links[key]) window.open(links[key], '_blank');
  };
});