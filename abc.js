let turn = 'x';
let title = document.querySelector('.title');
let squares = [];
function setout() {
    setInterval(function () { title.innerHTML += '.' }, 1000)
    setTimeout(function () { location.reload() }, 2000)
}
function winner() {
    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById('item' + i).innerHTML;
    }

    if (squares[1] == squares[2] && squares[2] == squares[3] && squares[2] != '') {
        title.innerHTML = ("winner is " + squares[3]);
        setout()
    }
    else if (squares[4] == squares[5] && squares[5] == squares[6] && squares[4] != '') {
        title.innerHTML = ("winner is " + squares[5]);
        setout()

    }
    else if (squares[7] == squares[8] && squares[8] == squares[9] && squares[9] != '') {
        title.innerHTML = ("winner is " + squares[8]);
        setout()

    }
    else if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != '') {
        title.innerHTML = ("winner is " + squares[4]);
        setout()

    }
    else if (squares[2] == squares[5] && squares[5] == squares[8] && squares[2] != '') {
        title.innerHTML = ("winner is " + squares[2]);
        setout()

    }
    else if (squares[3] == squares[6] && squares[6] == squares[9] && squares[3] != '') {
        title.innerHTML = ("winner is " + squares[3]);
        setout()

    }
    else if (squares[1] == squares[5] && squares[5] == squares[9] && squares[1] != '') {
        title.innerHTML = ("winner is " + squares[9]);
        setout()
    }

    else if (squares[3] == squares[5] && squares[5] == squares[7] && squares[3] != '') {
        title.innerHTML = ("winner is " + squares[3]);
        setout()

    }

}
function getname(id) {
    let element = document.getElementById(id);
    if (turn === 'x' && element.innerHTML == '') {
        element.innerHTML = 'x';
        turn = 'o';
        title.innerHTML = "o";
    }
    else if (turn === 'o' && element.innerHTML == '') {
        element.innerHTML = 'o';
        turn = 'x';
        title.innerHTML = "x ";
    }
    winner();
}







