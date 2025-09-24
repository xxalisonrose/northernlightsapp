fetch('https://auroraslive.io/api/v1/all')
  .then(response => {
    if (!response.ok) throw new Error('Network response was not OK');
    return response.json();
  })
  .then(data => {
    console.log('Current Kp Index:', data.kp.KP);
    console.log('Bz:', data.bz);
    console.log('Northern Hemisphere Oval Strength:', data.ovation.north);
    // Add more usage as needed
  })
  .catch(error => {
    console.error('There was a problem with the fetch operation:', error);
  });
