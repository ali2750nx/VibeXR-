function startWorkout(type, calories) {
    alert(`Starting ${type} workout! Estimated calories: ${calories} kcal`);
    document.getElementById('calories').innerText = calories + ' kcal';
    document.getElementById('caloriesDetails').innerText = `You burned approximately ${calories} kcal during your ${type} workout.`;
}
