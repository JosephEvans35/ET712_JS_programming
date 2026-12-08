import { useState } from 'react';
import './App.css';

function App() {

  const messages = [
    "I think, therefore I am",
    "I have a dream",
    "The only thing we have to fear is fear itself"
  ];

  const [counter, setCounter] = useState(1);

  // Open and close button state 
  const [isopen, setIsopen] = useState(false);

  const [inputs, setInput] = useState({});

  const handle_changes = function(event) {
    const { name, value } = event.target;
    setInput({ ...inputs, [name]: value });
  };

  return (
    <div className='App'>
      <h1 className='title'>Slice by Joseph Evans</h1>
      <section className='slicewrappr'>
        <div className='numberwrapper'>
          <div className={counter === 1 ? "active" : ""}><p>1</p></div>
          <div className={counter === 2 ? "active" : ""}><p>2</p></div>
          <div className={counter === 3 ? "active" : ""}><p>3</p></div>
        </div>

        <p className='msg'><em style={{ "color": 'orangered' }}>{messages[counter - 1]}</em></p>
        <div className='btngroup'>
          <button onClick={() => { if (counter > 1) setCounter(counter - 1); }}>Previous</button>
          <button onClick={() => { if (counter < messages.length) setCounter(counter + 1); }}>Next</button>
        </div>
      </section>

      <h1>Open and close session</h1>
      <section className='container'>
      <div className='info'>
        <b>Cat (Felis catus)</b>, commonly referred to as the domesticated cat or a house cat. <button onClick={() => setIsopen(!isopen)} className='readmore'>{isopen ? "Hide" : "Read More"}</button>
      </div>

      <article>
        {
        isopen &&
        (
        <div className='readmore'>
          The cat (Felis catus), also called domestic cat and house cat, is a small domesticated carnivorous mammal. It is a member of Felidae, the family of mammals in the order Carnivora also colloquially referred to as cats. An obligate carnivore requiring a predominantly meat-based diet, it has retractable claws adapted to killing small prey species such as mice and rats. It has a strong, flexible body, quick reflexes, and sharp teeth, and its night vision and sense of smell are well developed. It is a social species, but a solitary hunter and a crepuscular predator. Cat communication includes meowing, purring, trilling, hissing, growling, grunting, body language, and scent marking. It can hear sounds too faint or too high in frequency for human ears, such as those made by small mammals. It secretes and perceives pheromones. Cat intelligence is evident in its ability to adapt, learn through observation, and solve problems. The domestic cat is the only domesticated species of the family Felidae.
        </div>
        )
      }
    </article>
  </section>

  <h1>Forms</h1>
  <form className='myform' onSubmit={(event) => event.preventDefault()}>
  <fieldset>
  <legend>
  Form in ReactJS
  </legend>
  <div className='formgroup'>
    <label>
      Enter Username 
      <input
      type='text'
      id='name'
      className='inputstyle'
      name='username'
      placeholder='Type the username...'
      onChange={handle_changes}
      value={inputs.username || ''}
      />
    </label>
  </div>
  <div className='formgroup'>
    <label> Ender lucky number:
      <input
      type='number'
      id='luckynumber'
      name='luckynumber'
      value={inputs.luckynumber || ''}
      onChange={handle_changes}
      />
    </label>
  </div>
  <div className='formgroup'>
    <label> Select a Gender:
      <select name='gender' value={inputs.gender || ''} onChange={handle_changes}>
        <option value=''>Select a gender</option>
        <option value='female'>Female</option>
        <option value='male'>Male</option>
        <option value='other'>Other</option>
      </select>
    </label>


  </div>

  <button type='submit' className='btnsubmit'>Submit</button>
  </fieldset>
  </form>

  <h2>From result</h2>
  <p>The Username = {inputs.username}</p>
  <p>The Lucky Number = {inputs.luckynumber}</p>
  <p>The Gender = {inputs.gender}</p>

    </div>
  );
}

export default App;
