

let title = document.querySelector('.title');

let turn = 'x';
let squares = [];

let xWins = 0;
let oWins = 0;
let draws = 0;

let xWinsElement = document.getElementById('xWins');
let oWinsElement = document.getElementById('oWins');
let drawsElement = document.getElementById('draws');


function end(num1, num2, num3) {

    title.innerHTML = `${squares[num1]} winner`;

    if (squares[num1] === 'x') {
        xWins++;
        xWinsElement.innerHTML = xWins;
    } 
    else if (squares[num1] === 'O') {
        oWins++;
        oWinsElement.innerHTML = oWins;
    }

    document.getElementById('item' + num1).style.background = ' linear-gradient(135deg, #F3B6A2, #E8A0B8)';
    document.getElementById('item' + num2).style.background = 'linear-gradient(135deg, #F3B6A2, #E8A0B8)';
    document.getElementById('item' + num3).style.background = 'linear-gradient(135deg, #F3B6A2, #E8A0B8)';

let dots = setInterval(function () {title.innerHTML += '.';}, 1000);

setTimeout(function () {
    clearInterval(dots);

    for (let i = 1; i < 10; i++) {
        document.getElementById('item' + i).innerHTML = '';
        document.getElementById('item' + i).style.background = '';
    
    }
     document.getElementById('item' + num1).style.background = '';
     document.getElementById('item' + num2).style.background = '';
     document.getElementById('item' + num3).style.background = '';
    turn = 'x';
    title.innerHTML = 'X';
 }, 4000);
}

function winner() {

    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById('item' + i).innerHTML;
    }

    if (squares[1] == squares[2] && squares[2] == squares[3] &&  squares[1] != '') {

        end(1, 2, 3);
    }

    else if (squares[4] == squares[5] &&squares[5] == squares[6] && squares[5] != '') {

        end(4, 5, 6);
    }

    else if (squares[7] == squares[8] && squares[8] == squares[9] && squares[8] != '') {

        end(7, 8, 9);
    }

    else if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != '') {

        end(1, 4, 7);
    }

    else if (squares[2] == squares[5] && squares[5] == squares[8] && squares[5] != '') {

        end(2, 5, 8);
    }

    else if (squares[3] == squares[6] && squares[6] == squares[9] && squares[9] != '') {

        end(3, 6, 9);
    }

    else if (squares[1] == squares[5] && squares[5] == squares[9] && squares[5] != '') {

        end(1, 5, 9);
    }

    else if (squares[3] == squares[5] && squares[5] == squares[7] && squares[5] != '') {

        end(3, 5, 7);
    }


    else {
        let full = true;

        for (let i = 1; i < 10; i++) {
            if (squares[i] == '') {
                full = false;
            }
        }

        if (full) {
            draws++;
            drawsElement.innerHTML = draws;

            title.innerHTML = 'Draw';

            setTimeout(function () {
                for (let i = 1; i < 10; i++) {
                    document.getElementById('item' + i).innerHTML = '';
                    document.getElementById('item' + i).style.background = '';
                }

                turn = 'x';
                title.innerHTML = 'X';
            }, 2000);
        }
    }
}


function game(id) {

    let element = document.getElementById(id);

    if (turn === 'x' && element.innerHTML == '') {

        element.innerHTML = 'x';
        
        turn = 'O';
        title.innerHTML = 'O';

    }

    else if (turn === 'O' && element.innerHTML == '') {

        element.innerHTML = 'O';
       
        turn = 'x';
        title.innerHTML = 'X';
    }

    winner();
}
