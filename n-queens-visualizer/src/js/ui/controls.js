import { getState, setState } from '../state.js';
import { initBoard } from './board.js';

export function setupControls(onSolve, onReset) {
    const nInput = document.getElementById('n-input');
    const nValue = document.getElementById('n-value');
    const speedInput = document.getElementById('speed-input');
    const solveBtn = document.getElementById('solve-btn');
    const resetBtn = document.getElementById('reset-btn');

    nInput.addEventListener('input', (e) => {
        const n = parseInt(e.target.value);
        nValue.textContent = n;
        setState({ n });
        initBoard(n);
        onReset();
    });

    speedInput.addEventListener('change', (e) => {
        setState({ speed: e.target.value });
    });

    solveBtn.addEventListener('click', () => {
        const { isSolving } = getState();
        if (isSolving) {
            setState({ cancelSolving: true });
        } else {
            onSolve();
        }
    });

    resetBtn.addEventListener('click', () => {
        const { isSolving } = getState();
        if (isSolving) {
            setState({ cancelSolving: true });
        }
        onReset();
    });
}

export function updateSolveButton(isSolving) {
    const solveBtn = document.getElementById('solve-btn');
    const btnText = solveBtn.querySelector('.btn-text');
    const spinner = solveBtn.querySelector('.loading-spinner');

    if (isSolving) {
        btnText.textContent = 'Stop Solving';
        spinner.classList.remove('hidden');
        solveBtn.classList.add('btn-danger');
    } else {
        btnText.textContent = 'Solve Now';
        spinner.classList.add('hidden');
        solveBtn.classList.remove('btn-danger');
    }
}
