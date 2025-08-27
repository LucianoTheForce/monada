export interface Slide {
  id: number;
  videos: string[];
  subtitleKey: string;
  descriptionKey: string;
}

export const slideData: Slide[] = [
  {
    id: 1,
    videos: [
      'video17.mp4',
      'video18.mp4',
      'video19.mp4',
      'video20.mp4',
    ],
    subtitleKey: 'slide.option1',
    descriptionKey: 'slide.installation1'
  },
  {
    id: 2,
    videos: [
      'video21.mp4',
      'video22.mp4',
      'video23.mp4',
      'video24.mp4',
    ],
    subtitleKey: 'slide.option2',
    descriptionKey: 'slide.installation2'
  },
  {
    id: 3,
    videos: [
      'video25.mp4',
      'video26.mp4',
      'video27.mp4',
      'video28.mp4',
    ],
    subtitleKey: 'slide.option3',
    descriptionKey: 'slide.installation3'
  },
  {
    id: 4,
    videos: [
      'video29.mp4',
      'video30.mp4',
      'video31.mp4',
      'video32.mp4',
    ],
    subtitleKey: 'slide.option4',
    descriptionKey: 'slide.installation4'
  },
  {
    id: 5,
    videos: [
      'video33.mp4',
      'video34.mp4',
      'video35.mp4',
      'video36.mp4',
    ],
    subtitleKey: 'slide.option5',
    descriptionKey: 'slide.installation5'
  },
  {
    id: 6,
    videos: [
      'video45.mp4',
      'video46.mp4',
      'video47.mp4',
      'video48.mp4',
    ],
    subtitleKey: 'slide.option6',
    descriptionKey: 'slide.installation6'
  },
  {
    id: 7,
    videos: [
      'video49.mp4',
      'video50.mp4',
      'video51.mp4',
      'video52.mp4',
    ],
    subtitleKey: 'slide.option7',
    descriptionKey: 'slide.installation7'
  },
  {
    id: 8,
    videos: [
      'video5.mp4',
      'video6.mp4',
      'video7.mp4',
      'video8.mp4',
    ],
    subtitleKey: 'slide.option8',
    descriptionKey: 'slide.installation8'
  }
];