var app = angular.module('weatherApp', []);

app.controller('WeatherController', function ($scope, $http) {

  $scope.getWeather = function () {
    if (!$scope.cityName) {
      $scope.errorMessage = "Please enter a city name!";
      $scope.weatherData = null;
      return;
    }

    // Step 1: Convert city name to coordinates using Open-Meteo Geocoding API
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${$scope.cityName}`;

    $http.get(geoUrl).then(function (geoResponse) {
      if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
        $scope.errorMessage = "City not found!";
        $scope.weatherData = null;
        return;
      }

      const city = geoResponse.data.results[0];
      const lat = city.latitude;
      const lon = city.longitude;

      // Step 2: Fetch weather for that location
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

      $http.get(weatherUrl).then(function (weatherResponse) {
        $scope.weatherData = {
          name: city.name,
          country: city.country,
          temperature: weatherResponse.data.current_weather.temperature,
          windspeed: weatherResponse.data.current_weather.windspeed,
          weathercode: weatherResponse.data.current_weather.weathercode,
        };
        $scope.errorMessage = null;
      }, function () {
        $scope.errorMessage = "Error fetching weather data!";
        $scope.weatherData = null;
      });

    }, function () {
      $scope.errorMessage = "Error fetching location data!";
      $scope.weatherData = null;
    });
  };
});
