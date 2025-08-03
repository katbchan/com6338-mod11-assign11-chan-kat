const getPoemBtn = document.getElementById('get-poem')
const poemEl = document.getElementById('poem')
const poemURL = 'https://poetrydb.org/random,linecount/1;12/author,title,lines.json'

const getJSON = url => fetch(url).then(res => res.json())

const pipe = (...fns) => firstArg => fns.reduce((returnValue, fn) => fn(returnValue), firstArg)

const makeTag = tag => str => `<${tag}>${str}</${tag}>`

// complete this function
const makePoemHTML = (poemArr) => {
  const poem = poemArr[0];
  const makeH2 = makeTag("h2");
  const makeH3 = makeTag("h3");
  const makeEm = makeTag("em");
  const makeP = makeTag("p");
  const title = makeH2(poem.title);
  const author = pipe(makeEm, makeH3)(`by ${poem.author}`);
  const stanzas = [];
  let stanzaLines = [];

  for (const line of poem.lines) {
    if (line === '') {
      stanzas.push(stanzaLines)
      stanzaLines = []
    } else {
      stanzaLines.push(line)
    }
  }
  stanzas.push(stanzaLines)

  const stanzaParagraphs = stanzas.map(stanza => {
    const stanzaHTML = stanza.join('<br>')
    return makeP(stanzaHTML)
  }).join('')
  return title + author + stanzaParagraphs
}

// attach a click event to #get-poem
getPoemBtn.onclick = async function() {
  // renders the HTML string returned by makePoemHTML to #poem
  poemEl.innerHTML = makePoemHTML(await getJSON(poemURL))
}
