// Case study: M Prime Interiors, a 3D website in development (about 90% complete)
const SCREEN = 1920 / 947;
const SHOT = { type: 'image', src: '/projects/mprime/home.webp', url: 'M Prime Interiors', ratio: SCREEN, focus: 'left top' };

export default {
  intro:
    'M Prime Interiors is a Coimbatore interior design studio. I am building them a website that feels like walking through one of their homes: real 3D rooms, 360° views and slow, cinematic scroll, so visitors experience the work instead of just scrolling past photos.',
  cover: { theme: 'sunrise', media: SHOT },
  facts: [
    { label: 'Role', value: 'Design, 3D & Full-stack Development' },
    { label: 'Client', value: 'M Prime Interiors, Coimbatore' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'In development, 90% complete' },
  ],
  sections: [
    {
      id: 'overview',
      nav: 'Overview',
      eyebrow: 'Overview',
      title: 'An interior studio deserves more than a photo gallery',
      body: [
        'Interior design is about space, light and how a room feels when you stand in it. Flat photos lose most of that. The goal for M Prime was a site that brings the feeling back, so a family in Coimbatore can step into a finished living room from their phone before they ever visit the studio.',
      ],
      blocks: [
        {
          type: 'media',
          browser: SHOT,
          caption: 'Selected Projects: 21 homes, offices and hotels, filtered by Residential, Commercial, Hospitality and Styling.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Feel the space', text: 'Rooms are shown in 3D with depth and light, not as cropped photos.' },
            { title: 'Explore at your pace', text: '360° views let visitors look around a finished room on their own.' },
            { title: 'A premium first impression', text: 'Every scroll is slow, smooth and calm, matching the studio’s luxury work.' },
          ],
        },
      ],
    },
    {
      id: 'experience',
      nav: 'Experience',
      eyebrow: 'Experience',
      title: 'A grand, smooth 3D journey through every project',
      body: [
        'The site opens like the entrance to a house. As you scroll, the camera moves through archways and rooms built in 3D, and each project card leads into its own space. Soft film grain, warm light and gentle parallax keep it feeling crafted rather than digital.',
      ],
      blocks: [
        {
          type: 'insights',
          items: [
            { title: '3D rooms', text: 'Interiors modelled in Blender and rendered live in the browser with Three.js.' },
            { title: '360° views', text: 'Drag to look around a finished room, on desktop or by moving your phone.' },
            { title: 'Cinematic scroll', text: 'The camera glides through the house as you scroll, with smooth easing on every step.' },
            { title: 'Project filters', text: 'Residential, Commercial, Hospitality and Styling, so visitors find their kind of space fast.' },
          ],
        },
      ],
    },
    {
      id: 'build',
      nav: 'How it’s built',
      eyebrow: 'How it’s built',
      title: 'Heavy 3D, still fast to load',
      body: [
        '3D sites can easily feel slow. I kept the models light, load each room only when it is needed and fall back to sharp images on older phones, so the site stays smooth without making anyone wait.',
      ],
      blocks: [
        {
          type: 'cards',
          columns: 4,
          items: [
            { title: 'Next.js & React', text: 'Pages, routing and fast loading, with each project on its own page.' },
            { title: 'Three.js', text: 'Live 3D scenes, camera moves and 360° room views in the browser.' },
            { title: 'Blender', text: 'Rooms and furniture modelled, lit and optimised for the web.' },
            { title: 'Tailwind & Vite', text: 'A clean design system and quick builds while iterating on 3D scenes.' },
          ],
        },
      ],
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: '90% complete and heading to launch',
      body: [
        'The home page, project gallery and 3D journey are built. The final stretch is polishing the 360° rooms, tuning performance on mobile and adding the remaining project pages before launch.',
      ],
      blocks: [
        {
          type: 'insights',
          items: [
            { title: 'Done', text: 'Home, project gallery with filters, 3D scroll journey and core pages.' },
            { title: 'In progress', text: '360° room polish and mobile performance tuning.' },
            { title: 'Next', text: 'Remaining project pages, final content and launch.' },
            { title: 'Stack', text: 'Next.js, React, Three.js, Blender, Tailwind CSS and Vite.' },
          ],
        },
      ],
    },
  ],
};
