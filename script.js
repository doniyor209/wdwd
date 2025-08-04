let current = 0;
const lights = ['red', 'yellow', 'green'];

function changeLight() {

    lights.forEach(id => {
        document.getElementById(id).classList.remove('active');
    });

    const currentId = lights[current];
    document.getElementById(currentId).classList.add('active');

    current = (current + 1) % lights.length;
}
