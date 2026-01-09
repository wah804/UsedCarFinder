// Imports
import './styles/index.scss';
import carData from '../car-dataset.json';

// DOM Elements
const yearSelect = document.getElementById('yearSelect');
const makeSelect = document.getElementById('makeSelect');
const modelSelect = document.getElementById('modelSelect');

// State
let selectedYear = null;
let selectedMake = null;
let selectedModel = null;

// Initialize Application
function init() {
  console.log('App Initialized');
  populateYears();
  attachEventListeners();
}

// 1. Populate Years
function populateYears() {
  // Get unique years, sort descending
  const years = [...new Set(carData.map(car => car.year))].sort((a, b) => b - a);
  
  years.forEach(year => {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
  });
}

// 2. Populate Makes (dependent on Year)
function populateMakes(year) {
  // Reset Makes
  makeSelect.innerHTML = '<option value="">Select Make</option>';
  makeSelect.disabled = true;
  
  // Reset Models (cascade)
  modelSelect.innerHTML = '<option value="">Select Model</option>';
  modelSelect.disabled = true;

  if (!year) return;

  // Filter cars by year, get unique makes
  const makes = [...new Set(
    carData
      .filter(car => car.year === parseInt(year))
      .map(car => car.Manufacturer)
  )].sort();

  // Populate options
  makes.forEach(make => {
    const option = document.createElement('option');
    option.value = make;
    option.textContent = make; // Capitalize if needed, though dataset seems mixed
    makeSelect.appendChild(option);
  });

  makeSelect.disabled = false;
}

// 3. Populate Models (dependent on Year AND Make)
function populateModels(year, make) {
  // Reset Models
  modelSelect.innerHTML = '<option value="">Select Model</option>';
  modelSelect.disabled = true;

  if (!year || !make) return;

  // Filter cars, get unique models
  const models = [...new Set(
    carData
      .filter(car => car.year === parseInt(year) && car.Manufacturer === make)
      .map(car => car.model)
  )].sort();

  // Populate options
  models.forEach(model => {
    const option = document.createElement('option');
    option.value = model;
    option.textContent = model;
    modelSelect.appendChild(option);
  });

  modelSelect.disabled = false;
}

// 4. Handle Final Selection
function handleFinalSelection(year, make, model) {
  if (!year || !make || !model) return;

  // Find cars matching all criteria
  const matchingCars = carData.filter(car => 
    car.year === parseInt(year) && 
    car.Manufacturer === make && 
    car.model === model
  );

  console.log('--- Car Details Selected ---');
  console.log(`Year: ${year}, Make: ${make}, Model: ${model}`);
  console.log('Matching Entries:', matchingCars);
  
  // If user wants just one main record logged clearly:
  if (matchingCars.length > 0) {
      console.log('Primary Match:', matchingCars[0]);
  }
}

// Event Listeners
function attachEventListeners() {
  
  // Year Change
  yearSelect.addEventListener('change', (e) => {
    selectedYear = e.target.value;
    selectedMake = null;
    selectedModel = null;
    populateMakes(selectedYear);
  });

  // Make Change
  makeSelect.addEventListener('change', (e) => {
    selectedMake = e.target.value;
    selectedModel = null;
    populateModels(selectedYear, selectedMake);
  });

  // Model Change
  modelSelect.addEventListener('change', (e) => {
    selectedModel = e.target.value;
    handleFinalSelection(selectedYear, selectedMake, selectedModel);
  });
}

// Start
init();
