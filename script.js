const PokemonName = document.querySelector('.pokemon_name');
const PokemonNumber = document.querySelector('.pokemon_number');
const PokemonImage = document.querySelector('.pokemon_image');

const buttonPrev = document.querySelector('.btn-prev');
const buttonNext = document.querySelector('.btn-next');

const form = document.querySelector('.form');
const input = document.querySelector('.input_search');

let searchPokemon =1;

const fetchPokemon = async(pokemon) => {
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

    if (APIResponse.status === 200) {
        const data = await APIResponse.json();
        console.log(APIResponse);
        return data;
    }
}

const renderPokemon = async(pokemon) => {


    PokemonName.innerHTML ='Loading...';
    PokemonNumber.innerHTML ='';

    const data = await fetchPokemon(pokemon);
    if (data){
        PokemonImage.style.display = 'block';
        PokemonName.innerHTML = data.name;
        PokemonNumber.innerHTML = data.id;
        PokemonImage.src = data['sprites']['versions']['generation-v']['black-white']
        ['animated']['front_default'];
        input.value = '';
        searchPokemon = data.id;

    } else {
        PokemonImage.style.display = 'None';
        PokemonName.innerHTML = 'Pokemon not found...';
    }
}

form.addEventListener('submit',(event)=> {

    event.preventDefault();

    renderPokemon(input.value.toLowerCase());
    input.value = '';

})



buttonPrev.addEventListener('click', ()=> {
  if (searchPokemon >1){
  searchPokemon -=1;
 renderPokemon(searchPokemon);
  }
});

buttonNext.addEventListener('click', ()=> {
 searchPokemon +=1;
 renderPokemon(searchPokemon);
});
renderPokemon(searchPokemon);