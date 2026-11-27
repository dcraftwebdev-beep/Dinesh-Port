// Case study: RSSDI Save the Feet 2.0, doctor and patient portals with a multi level admin dashboard.
// Only the login screen is shown publicly; the dashboards hold patient data.
const ADMIN_SHOT = { type: 'image', src: '/projects/rssdi/admin-login.webp', url: 'RSSDI Save the Feet 2.0 · Admin', ratio: 1920 / 947, focus: 'left top' };
const SHOT = { type: 'image', src: '/projects/rssdi/doctor-login.webp', url: 'RSSDI Save the Feet 2.0', ratio: 1920 / 998, focus: 'left top' };

export default {
  intro:
    'Save the Feet 2.0 is a diabetic foot care programme run by RSSDI. I built its whole platform on my own, from first screen to launch: a doctor portal, a patient portal and an admin dashboard where a master admin and sub admins handle 5,000+ patient and doctor records in a single day.',
  cover: { theme: 'sky', media: SHOT },
  facts: [
    { label: 'Role', value: 'Solo Full-stack Developer' },
    { label: 'Client', value: 'RSSDI' },
    { label: 'Year', value: '2026' },
    { label: 'Stack', value: 'React, Vite, CSS Modules, PHP' },
  ],
  sections: [
    {
      id: 'overview',
      nav: 'Overview',
      eyebrow: 'Overview',
      title: 'One platform for doctors, patients and the people who run it',
      body: [
        'The programme connects doctors across the country with patients who need foot care screening. That means three very different users in one system: doctors adding and following up on patients, patients checking their own details, and an admin team keeping thousands of records accurate every day.',
      ],
      blocks: [
        {
          type: 'media',
          browser: SHOT,
          caption: 'The Doctor Login: Google or email sign in, with patient management, Excel export, bulk import and a sample Excel template. Screens with patient data stay private.',
        },
        {
          type: 'stats',
          items: [
            { value: '5,000+', label: 'Records handled in a day', meta: 'Patients and doctors' },
            { value: '4', label: 'Types of users', meta: 'Master admin, sub admin, doctor, patient' },
            { value: '1', label: 'Developer', meta: 'Built start to finish, solo' },
          ],
        },
      ],
    },
    {
      id: 'portals',
      nav: 'Portals',
      eyebrow: 'Portals',
      title: 'Separate portals, each showing only what that person needs',
      body: [
        'Every user signs in to their own portal. Each one is shaped around a single job, so a doctor never sees admin tools and a patient never sees anyone else’s data.',
      ],
      blocks: [
        {
          type: 'cards',
          items: [
            { title: 'Doctor portal', text: 'Doctors register, add patients, record screening details and follow up over time.' },
            { title: 'Patient portal', text: 'Patients see their own records and updates in a simple, mobile friendly view.' },
            { title: 'Admin portal', text: 'Master admin and sub admins manage doctors, patients, reports and their own profiles.' },
          ],
        },
      ],
    },
    {
      id: 'admin',
      nav: 'Admin roles',
      eyebrow: 'Admin roles',
      title: 'A master admin, sub admins and clear permissions',
      body: [
        'The hardest part was access. The master admin controls everything and creates sub admins, and each sub admin only sees and edits what they are allowed to. Every sign in uses a one time password sent to a registered email, so there are no shared passwords to leak.',
      ],
      blocks: [
        {
          type: 'media',
          browser: ADMIN_SHOT,
          caption: 'The Admin & Subadmin Portal login, with passwordless sign in by email OTP.',
        },
        {
          type: 'insights',
          items: [
            { title: 'Doctor management', text: 'Onboard, update and manage doctor profiles from one place.' },
            { title: 'Download reports', text: 'Export doctor and patient data to reports with a single click.' },
            { title: 'Role based access', text: 'Master admin and sub admin permissions decide who can view and edit what.' },
            { title: 'OTP sign in', text: 'Passwordless email OTP login for every admin account.' },
          ],
        },
      ],
    },
    {
      id: 'scale',
      nav: 'Scale',
      eyebrow: 'Scale',
      title: 'Built to stay fast with thousands of records a day',
      body: [
        'On busy days the team handles more than 5,000 patient and doctor records. Tables load page by page, search and filters run on the server, and exports are generated in the background, so the dashboard stays quick even as the data grows.',
      ],
      blocks: [
        {
          type: 'cards',
          columns: 4,
          items: [
            { title: 'React + Vite', text: 'A fast single page dashboard with quick builds during development.' },
            { title: 'CSS Modules', text: 'Scoped styles for each component, so a large UI stays easy to change.' },
            { title: 'PHP backend', text: 'REST APIs for portals, roles, OTP login, records and report exports.' },
            { title: 'Server side search', text: 'Pagination, filters and search that stay fast at 5,000+ records a day.' },
          ],
        },
      ],
    },
    {
      id: 'impact',
      nav: 'Impact',
      eyebrow: 'Impact',
      title: 'Start to finish, single handed',
      body: [
        'I planned, designed, built and shipped every part of the platform myself: the database, the PHP APIs, all three portals and the admin dashboard. The programme now runs its daily data work through it.',
      ],
      blocks: [
        {
          type: 'insights',
          items: [
            { title: 'One system', text: 'Doctors, patients and admins work from the same, always up to date data.' },
            { title: 'Less manual work', text: 'Reports that took hours to compile are now one click.' },
            { title: 'Safer data', text: 'Role based access and OTP login keep patient information protected.' },
            { title: 'Ready to grow', text: 'Built to handle more doctors, patients and admins as the programme expands.' },
          ],
        },
      ],
    },
  ],
};
