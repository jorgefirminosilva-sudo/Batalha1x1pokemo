const input1 = document.getElementById('input-1');
const input2 = document.getElementById('input-2');
const compareBtn = document.getElementById('compare-btn');

const statNames = {
  'hp': 'HP (Vida)',
  'attack': 'Ataque',
  'defense': 'Defesa',
  'special-attack': 'Atq. Especial',
  'special-defense': 'Def. Especial',
  'speed': 'Velocidade'
};

async function fetchPokemon(query) {
  const cleanQuery = query.trim().toLowerCase();
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${cleanQuery}`);
  if (!response.ok) {
    throw new Error('Pokémon não encontrado');
  }
  return await response.json();
}

function renderPokemon(side, data, opponentData) {
  const infoBox = document.getElementById(`info-${side}`);
  const errorBox = document.getElementById(`error-${side}`);
  const img = document.getElementById(`img-${side}`);
  const name = document.getElementById(`name-${side}`);
  const type = document.getElementById(`type-${side}`);
  const statsList = document.getElementById(`stats-${side}`);

  infoBox.classList.remove('hidden');
  errorBox.classList.add('hidden');

  img.src = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
  name.textContent = `#${data.id} ${data.name}`;
  type.textContent = data.types.map(t => t.type.name).join(' / ');

  statsList.innerHTML = '';

  data.stats.forEach((statObj, index) => {
    const myValue = statObj.base_stat;
    const oppValue = opponentData ? opponentData.stats[index].base_stat : myValue;

    const li = document.createElement('li');
    
    // Compara quem tem o status maior
    if (myValue > oppValue) {
      li.classList.add('win');
    } else if (myValue < oppValue) {
      li.classList.add('lose');
    }

    const label = statNames[statObj.stat.name] || statObj.stat.name;
    li.innerHTML = `<span>${label}</span> <span>${myValue}</span>`;
    statsList.appendChild(li);
  });
}

function showError(side) {
  document.getElementById(`info-${side}`).classList.add('hidden');
  document.getElementById(`error-${side}`).classList.remove('hidden');
}

async function comparePokemons() {
  let poke1 = null;
  let poke2 = null;

  try {
    poke1 = await fetchPokemon(input1.value);
  } catch {
    showError(1);
  }

  try {
    poke2 = await fetchPokemon(input2.value);
  } catch {
    showError(2);
  }

  if (poke1) renderPokemon(1, poke1, poke2);
  if (poke2) renderPokemon(2, poke2, poke1);
}

compareBtn.addEventListener('click', comparePokemons);

// Permite apertar Enter nos campos de texto para comparar
[input1, input2].forEach(input => {
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') comparePokemons();
  });
});

// Carrega Charizard vs Blastoise por padrão ao abrir
comparePokemons();