export interface WeatherCondition {
  id: string;
  name: string;
  description: string;
  visualEffect: string; // CSS class
  particleEffect?: string;
  duration: number; // in minutes
  probability: number; // 0-1 chance per hour of study
}

export const weatherConditions: WeatherCondition[] = [
  {
    id: 'clear',
    name: 'Clear Skies',
    description: 'Peaceful blue skies',
    visualEffect: 'weather-clear',
    duration: 60,
    probability: 0.4,
  },
  {
    id: 'cloudy',
    name: 'Cloudy',
    description: 'Soft clouds drift by',
    visualEffect: 'weather-cloudy',
    duration: 45,
    probability: 0.3,
  },
  {
    id: 'rain-light',
    name: 'Light Rain',
    description: 'Gentle rain nourishes the grove',
    visualEffect: 'weather-rain-light',
    particleEffect: 'rain-particles',
    duration: 30,
    probability: 0.15,
  },
  {
    id: 'sunset',
    name: 'Golden Sunset',
    description: 'Warm golden light bathes the grove',
    visualEffect: 'weather-sunset',
    duration: 20,
    probability: 0.1,
  },
  {
    id: 'stars',
    name: 'Starry Night',
    description: 'Beautiful night sky with stars',
    visualEffect: 'weather-stars',
    duration: 40,
    probability: 0.05,
  },
];

export interface TimeOfDay {
  id: string;
  name: string;
  hour: number; // 0-23
  skyGradient: string;
  lightIntensity: number; // 0-1
}

export const timesOfDay: TimeOfDay[] = [
  {
    id: 'dawn',
    name: 'Dawn',
    hour: 6,
    skyGradient: 'linear-gradient(to bottom, #ff7e5f 0%, #feb47b 30%, #87ceeb 70%, #1e3c72 100%)',
    lightIntensity: 0.7,
  },
  {
    id: 'morning',
    name: 'Morning',
    hour: 9,
    skyGradient: 'linear-gradient(to bottom, #87ceeb 0%, #b0e0f0 30%, #ffd89b 70%, #19547b 100%)',
    lightIntensity: 0.9,
  },
  {
    id: 'noon',
    name: 'Noon',
    hour: 12,
    skyGradient: 'linear-gradient(to bottom, #87ceeb 0%, #b0e0f0 30%, #ffd89b 70%, #19547b 100%)',
    lightIntensity: 1.0,
  },
  {
    id: 'afternoon',
    name: 'Afternoon',
    hour: 15,
    skyGradient: 'linear-gradient(to bottom, #87ceeb 0%, #b0e0f0 30%, #ffd89b 70%, #19547b 100%)',
    lightIntensity: 0.95,
  },
  {
    id: 'evening',
    name: 'Evening',
    hour: 18,
    skyGradient: 'linear-gradient(to bottom, #ff7e5f 0%, #feb47b 30%, #2c3e50 70%, #1e3c72 100%)',
    lightIntensity: 0.6,
  },
  {
    id: 'night',
    name: 'Night',
    hour: 21,
    skyGradient: 'linear-gradient(to bottom, #1a1a2e 0%, #16213e 30%, #0f3460 70%, #0f1e14 100%)',
    lightIntensity: 0.3,
  },
];

export class WeatherManager {
  private static instance: WeatherManager;
  private currentWeather: WeatherCondition = weatherConditions[0]; // Start with clear
  private currentTimeOfDay: TimeOfDay = timesOfDay[1]; // Start with morning
  private weatherEndTime: number = 0;

  private constructor() {}

  static getInstance(): WeatherManager {
    if (!WeatherManager.instance) {
      WeatherManager.instance = new WeatherManager();
    }
    return WeatherManager.instance;
  }

  // Update weather based on study time
  updateWeather(studyMinutes: number): { weather: WeatherCondition; timeOfDay: TimeOfDay } {
    const now = Date.now();

    // Update time of day based on real time
    const currentHour = new Date().getHours();
    this.currentTimeOfDay = timesOfDay.find(t => Math.abs(t.hour - currentHour) <= 1) || timesOfDay[1];

    // Check if current weather should end
    if (now > this.weatherEndTime) {
      this.rollNewWeather(studyMinutes);
    }

    return {
      weather: this.currentWeather,
      timeOfDay: this.currentTimeOfDay,
    };
  }

  private rollNewWeather(studyMinutes: number): void {
    // Increase probability based on study time (more study = more interesting weather)
    const studyBonus = Math.min(studyMinutes / 60, 2); // Max 2x probability after 1 hour

    let totalProbability = 0;
    const weightedConditions = weatherConditions.map(condition => {
      const weight = condition.probability * (1 + studyBonus);
      totalProbability += weight;
      return { condition, weight, cumulative: totalProbability };
    });

    const roll = Math.random() * totalProbability;
    const selected = weightedConditions.find(w => roll <= w.cumulative);

    if (selected) {
      this.currentWeather = selected.condition;
      this.weatherEndTime = Date.now() + (selected.condition.duration * 60 * 1000);
    }
  }

  getCurrentWeather(): WeatherCondition {
    return this.currentWeather;
  }

  getCurrentTimeOfDay(): TimeOfDay {
    return this.currentTimeOfDay;
  }
}

export const weatherManager = WeatherManager.getInstance();