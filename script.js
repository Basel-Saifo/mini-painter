//primary Operations Btns
let create = document.querySelector('#create');
let deleter = document.querySelector('#deleter');
let clear = document.querySelector('#clear');

//secondary Operations Btns
let eraser = document.querySelector('#eraser');
let drawer = document.querySelector('#drawer');

//values
let color = document.querySelector('#color');
let rows = document.querySelector('#row-set');
let cols = document.querySelector('#col-set');

//paint field
let paper = document.querySelector('.paper');
paper.innerHTML = ''

//Default Ops values
let isPainting = false;
let isErasing = false;

document.addEventListener('mouseup', function () {
    isPainting = false;
    isErasing = false;
});

deleter.addEventListener('click', function () {
    paper.innerHTML = ''
});

create.addEventListener('click', function () {
    if (paper.innerHTML === '') {
        let rowsCount = rows.value;
        let colsCount = cols.value;
        for (let x = 0; x < rowsCount; x++) {
            let row = document.createElement('div');
            row.classList.add('row-style');

            let field = document.createElement('div');
            field.classList.add('field-styler');

            row.appendChild(field);

            for (let y = 0; y < colsCount; y++) {
                let field = document.createElement('div');
                field.classList.add('field-styler');

                row.appendChild(field);
            }
            paper.appendChild(row);
        }
        eraser.addEventListener('click', function () {
            let fields = document.querySelectorAll('.field-styler');
            fields.forEach((x) => {
                x.addEventListener('click', function () {
                    x.setAttribute('style', 'background-color: #fff;');
                });
                x.addEventListener('mousedown', function () {
                    isErasing = true
                    x.setAttribute('style', 'background-color: #fff;');
                });
                x.addEventListener('mouseover', function () {
                    if (isErasing) {
                        x.setAttribute('style', 'background-color: #fff;');
                    }
                });
            });
        });

        drawer.addEventListener('click', function () {
            let fields = document.querySelectorAll('.field-styler');
            let chosenColor = color.value;
            fields.forEach((x) => {
                x.addEventListener('click', function () {
                    x.setAttribute('style', `background-color: ${chosenColor};`);
                });
                x.addEventListener('mousedown', function () {
                    isErasing = false;
                    isPainting = true;
                    x.setAttribute('style', `background-color: ${chosenColor};`);
                });
                x.addEventListener('mouseover', function () {
                    if (isPainting) {
                        x.setAttribute('style', `background-color: ${chosenColor};`);
                    }});
            });
        });
        clear.addEventListener('click', function () {
            let fields = document.querySelectorAll('.field-styler');
            fields.forEach(x => {
                x.setAttribute('style', 'background-color: #fff;');
            });
        });
    }
});