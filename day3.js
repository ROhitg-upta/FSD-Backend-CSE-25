// Async function that simulates fetching and displaying user data

function fetchUserData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: 'Rohit Kumar Gupta',
        rollNo: '2503201000942',
        course: 'B.Tech CSE-25',
        email: 'rohit.25b01010675@abes.ac.in'
      });
    }, 200);
  });
}

async function displayUserData() {
  try {
    console.log('Fetching user data...');
    const userData = await fetchUserData();
    console.log('User Data:', userData);
  } catch (error) {
    console.error('Failed to fetch user data:', error.message);
  }
}

displayUserData();
