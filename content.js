/* =====================================================================
   YOUR CONTENT
   This is the only file you need to edit to fill in your six interests.
   - Keep this file next to index.html.
   - Put pictures in a folder called "photos" next to it, then write their
     path like 'photos/maruichi.jpg'.
   - Text goes between quotes. For an apostrophe inside text, use ’
   - Leave anything you don't have yet as '' or null. The site hides it.
   - Add ?edit to your web address (…/Portfolio/?edit#interests) to see
     notes showing where each thing goes. Visitors never see them.
   ===================================================================== */
window.CONTENT = {

  /* ---------- BARUALUXEFILMS ----------
     Put your files here, next to index.html:
        media/photos/          photographs, about 2000 px on the long side
        media/photos/small/    optional smaller copies for faster loading
        media/videos/          .mp4 files
        media/videos/covers/   a still for each video
     The order below is the order on the page. Delete a line to remove one.  */
  films: {
    /* THE SHOWREEL. Set video to your reel: an .mp4 plays silently on a slow
       loop, and with sound when clicked. A YouTube or Vimeo link shows cover
       and plays when clicked. Until then your photographs drift by, and the
       play button opens the film in "watch".                               */
    reel: { video: '', cover: '', watch: 'https://youtu.be/hieFM4jkhnQ', watchTitle: 'My travels' },

    stats: [
      { n: 20,  after: '+',  label: 'Paying clients' },
      { n: 5,   after: '',   label: 'States reached' },
      { n: 500, after: 'K+', label: 'Views' },
      { n: 60,  after: '',   label: 'Days to reach 500K' }
    ],

    /* true shows labelled empty frames; false hides a chapter until it has
       something in it. Change this to false before sharing the page.       */
    placeholders: true,

    /* Photographs: { src: 'media/photos/01.jpg', small: '', w: 2000, h: 1333, caption: 'Boston, June 2025', alt: 'Bride laughing at sunset' }
       Brand films: { src: 'media/videos/cafe.mp4', cover: 'media/videos/covers/cafe.jpg', name: 'Brand', role: 'Director, editor' }
       Reels:       { src: 'media/videos/r1.mp4', cover: 'media/videos/covers/r1.jpg', views: '120K', caption: '' }                        */
    chapters: [
      { title: 'Moments in Motion', line: 'Love stories, through my lens.',                      kind: 'editorial', items: [] },
      { title: 'Beyond the Vows',   line: 'The people, places and stories in between.',          kind: 'contact',   items: [] },
      { title: 'Brands in Focus',   line: 'Bringing identities to life through film.',           kind: 'wide',      items: [] },
      { title: 'In a Few Seconds',  line: 'Short stories made for smaller screens.',             kind: 'reels',     items: [] }
    ]
  },

  /* ---------- I. MATCHA ---------- */
  matcha: {
    label: 'Taste & ritual',
    intro: 'Somewhere between the ritual of whisking matcha and the excitement of discovering a new café, this became a little obsession of mine. I’m slowly exploring different blends, preparations, and cafés in search of the perfect cup.',
    /* favourite: true puts the gold star on a café. Use it on one only.
       To add a café, copy a line. For lat and lng: right-click the place in
       any map app and copy the two numbers.
       order: 'Iced matcha latte'   rating: 1 to 5 (halves are fine)
       review: 'Your words'         photo: 'photos/cafe.jpg'            */
    places: [
      { name: 'Maruichi Select',   town: 'Brookline', state: 'Massachusetts', address: '299 Harvard St',                lat: 42.34298, lng: -71.12259, order: '', rating: null, review: '', photo: '' },
      { name: 'byChae',            town: 'Boston',    state: 'Massachusetts', address: '222 Newbury St',                lat: 42.34996, lng: -71.08114, order: '', rating: null, review: '', photo: '' },
      { name: 'nana’s green tea',  town: 'Boston',    state: 'Massachusetts', address: '175 Newbury St',                lat: 42.35059, lng: -71.07885, order: '', rating: null, review: '', photo: '' },
      { name: 'Broken Cup Teahouse', town: 'Cambridge', state: 'Massachusetts', address: '245 Main St, 12th floor',     lat: 42.36253, lng: -71.08724, order: '', rating: null, review: '', photo: '' },
      { name: 'Aokō Matcha',       town: 'Burlington', state: 'Massachusetts', address: '1 Wheeler Rd',                 lat: 42.47549, lng: -71.21371, order: '', rating: null, review: '', photo: '' },
      { name: 'Kafeiin',           town: 'Duluth',    state: 'Georgia',       address: '3865 Venture Dr',               lat: 33.95168, lng: -84.13833, favourite: true, order: '', rating: null, review: '', photo: '' },
      { name: 'Gong Gan',          town: 'Duluth',    state: 'Georgia',       address: '2645 N Berkeley Lake Rd NW',    lat: 33.97390, lng: -84.15820, order: '', rating: null, review: '', photo: '' },
      { name: 'Cafe Soon',         town: 'Duluth',    state: 'Georgia',       address: '3300 Peachtree Industrial Blvd', lat: 34.01610, lng: -84.16400, order: '', rating: null, review: '', photo: '' },
      { name: 'The Postcard',      town: 'Atlanta',   state: 'Georgia',       address: '3145 Peachtree Rd NE',          lat: 33.84028, lng: -84.37757, order: '', rating: null, review: '', photo: '' },
      { name: 'Thái Thanh Yến',    town: 'Duluth',    state: 'Georgia',       address: '3350 Steve Reynolds Blvd',      lat: 33.95696, lng: -84.14170, order: '', rating: null, review: '', photo: '' }
    ]
  },

  /* ---------- II. FILM & PHOTOGRAPHY ---------- */
  film: {
    label: 'Light & memory',
    intro: 'I run BaruaLuxeFilms, making films for weddings, individuals, businesses and brands. This roll is for the photographs I take for myself.',
    /* The order here is the order on the roll. Fill in caption, place and date
       whenever you like; anything left blank stays hidden. alt describes the
       picture for people who can't see it. w and h are its size.
       To add one, put the file in the photos folder and copy a line.     */
    photos: [
      { src: 'photos/valley-pond.jpg', caption: '', place: '', date: '', w: 1700, h: 1133, alt: 'A white gazebo on a pond below a green mountain in golden light' },
      { src: 'photos/red-temple.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'A red temple beside a koi pond, with misty mountains behind it' },
      { src: 'photos/sea-cliff.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'Waves breaking against layered red cliffs and green water' },
      { src: 'photos/monkeypod.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'A wide tree with winding branches, seen from below' },
      { src: 'photos/shoreline.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'A sandy bay and turquoise water beyond dark lava rock' },
      { src: 'photos/old-roots.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'Someone standing beneath an enormous tree wrapped in roots' },
      { src: 'photos/shell-bag.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'A hand holding a cream crochet shell bag in the forest' },
      { src: 'photos/red-van.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'A red van and palm trees below a mountain in low cloud' },
      { src: 'photos/green-ridge.jpg', caption: '', place: '', date: '', w: 1275, h: 1700, alt: 'Green ridges under heavy cloud' },
      { src: 'photos/overlook.jpg', caption: '', place: '', date: '', w: 1275, h: 1700, alt: 'Someone seen from behind, looking out over a canyon in the rain' },
      { src: 'photos/balcony-sail.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'A red and yellow sailboat on green water, seen from a dark balcony with two chairs' },
      { src: 'photos/golden-palms.jpg', caption: '', place: '', date: '', w: 1700, h: 1133, alt: 'Palm trees and a calm ocean at golden sunset' },
      { src: 'photos/windswept.jpg', caption: '', place: '', date: '', w: 1700, h: 1133, alt: 'Windblown palms above a row of surfboards, with sailboats on the water' },
      { src: 'photos/blue-evening.jpg', caption: '', place: '', date: '', w: 1700, h: 1133, alt: 'Surfers and sailboats on blue water beyond a palm-lined beach' },
      { src: 'photos/palm-road.jpg', caption: '', place: '', date: '', w: 1700, h: 1133, alt: 'A palm-lined road toward green mountains, seen through a windshield' },
      { src: 'photos/fallen-fruit.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'Small green fruit scattered along a sunlit path beside stones' },
      { src: 'photos/mountain-light.jpg', caption: '', place: '', date: '', w: 1133, h: 1700, alt: 'Bright clouds over a green mountain, with a white gazebo on the pond below' }
    ]
  },

  /* ---------- III. LITERATURE ---------- */
  literature: {
    label: 'Pages & margins',
    intro: '',
    /* Your current top five, in order. Fill in the three blank ones when
       you're ready: a book with no title stays an unlabelled volume.
       rating: 1 to 5   review: 'Your words'   colour: '#6d2f2a' (optional)
       reading: true adds a ribbon for a book you're in the middle of.  */
    books: [
      { title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson',  rating: null, review: '', colour: '#5c2614' },
      { title: 'The Alchemist',                       author: 'Paulo Coelho', rating: null, review: '', colour: '#1f4a3f' },
      { title: '101 Essays That Will Change the Way You Think', author: 'Brianna Wiest', rating: null, review: '', colour: '#5a2228' },
      { title: '', author: '', rating: null, review: '', colour: '#2a3557' },
      { title: '', author: '', rating: null, review: '', colour: '#57431c' }
    ]
  },

  /* ---------- IV. CREATIVE WRITING ---------- */
  writing: {
    label: 'Ink & imagination',
    intro: '',
    instagram: { text: 'More at @wordswith_depth', url: 'https://www.instagram.com/wordswith_depth' },
    /* The lines on the opening page */
    opening: `I had to lose myself,
To find out who I truly am.`,
    /* To add a poem, copy one below. Line breaks are kept exactly as you type
       them, and a blank line starts a new stanza. Long poems continue on the
       next page by themselves.
       title:  leave '' for an untitled poem; the contents use its first line
       center: true centres the lines
       art:    'thread', 'dune', 'bud', 'sun', 'branch', or '' for none     */
    pieces: [
      { title: "Someone's Permanent.", art: 'thread', text: `Something as sacred as love,
it is meant to spark a fire in the heart.
And a spindle of thoughts to spiral around,
within the mind of a hopeless romantic.

One cannot imagine a life without
such divine encounter.

With the touch of the shoulder,
and the brief engagement of the eyes.
It's as if, I've known this person my entire life.

With the breath we take together.
We are now pronounced as one.

And to that,
I pray our hearts beat as one,
for eternity to come.` },
      { title: 'My peace.', center: true, art: 'dune', text: `all these thoughts flood my head.
how would one turn them off?

at one moment in time,
she thinks ah, what a breath of fresh air.

then another,
down a spiral of darkness within oneself.

the strength,
it takes for her not to shatter.

the strength,
it takes for her to see the light.

the strength,
it takes for her to believe, that one day...

she'll find her peace.` },
      { title: '23.', center: true, art: 'bud', text: `It was at that moment of clarity,
to which falls upon
the realization of self.

Looking upon the world around us,
what is real & what is not.

Impermanence.

Self worth.

Value.

Look within,
A cloud hovering over the wanderlust

Aimlessly wandering into the vast forest of thoughts

When deep down,
You can clearly see what your heart truly desires.

To these eyes that look beyond the border,
one imagines a fond of hope

Tis the hope that would make sense one day,
the missing puzzle piece to this dubiety.

Hiding beneath the wrath of fear.
The roots within ourselves,
whispers

I had to lose myself,
To find out who I truly am.` },
      { title: 'oh brave woman.', art: 'sun', text: `A step taken.
Rays of light between the depths of my hair
Oh what a world
Decisions to be made.

To go against or fall upon the flocks of puppets
You are strong.
No one
And I mean no could take you down
Chin up.
Look forward.

You are the change.
Create a revolution
It starts with you.

Dream Big.` },
      { title: '', center: true, art: 'branch', text: `I hope I can find myself again
In the midst of the draft darkness
Falling off the branch
I so barely hang on to` }
    ]
  },

  /* ---------- V. HOBBY MAXXING ---------- */
  hobby: {
    label: 'Curiosity & growth',
    intro: 'I pick up hobbies constantly, so I helped build an app for finding new ones.',
    link: { text: 'See HobbyBloom', url: '#hobbybloom' },
    /* One line here is one pin on the banner. When you start a new hobby,
       copy a line, change the name, choose a pin and write yourself a note:

       { name: 'Pottery', pin: 'pottery', date: 'Jan 2027', note: 'My first bowl leaned to the left.', photo: '', isNew: true },

       isNew: true puts a little "new" tag on it. Remove it when it isn't new.

       Pins already made: film, camera, writing, matcha, vlog, travel, books,
       crochet, pottery, painting, baking, cooking, garden, hiking, music,
       yoga, candle, swimming, gaming, guitar, coding, puzzle, flowers,
       stargazing, skating, karaoke, tickets, languages, food, movienight.
       Any other word makes a round gold pin with the hobby's first letter. */
    items: [
      { name: 'Filmmaking', pin: 'film', date: '', note: 'I founded BaruaLuxeFilms in 2025.', photo: '' },
      { name: 'Photography', pin: 'camera', date: '', note: '', photo: '' },
      { name: 'Creative writing', pin: 'writing', date: '', note: '', photo: '' },
      { name: 'Matcha making', pin: 'matcha', date: '', note: '', photo: '' },
      { name: 'Vlogging', pin: 'vlog', date: '', note: '', photo: '' },
      { name: 'Watching Ghibli movies', pin: 'movienight', date: '', note: '', photo: '' },
      { name: 'Going to the movies', pin: 'tickets', date: '', note: 'Avid moviegoer, in love with watching movies in the theatre.', photo: '' },
      { name: 'Learning new languages', pin: 'languages', date: '', note: '', photo: '' },
      { name: 'Trying new food, cafés and restaurants', pin: 'food', date: '', note: '', photo: '' },
      { name: 'Reading books', pin: 'books', date: '', note: '', photo: '' },
      { name: 'Traveling', pin: 'travel', date: '', note: '', photo: '' }
    ]
  },

  /* ---------- VI. TRAVEL & VLOGGING ---------- */
  travel: {
    label: 'Places & stories',
    intro: '',
    /* { name: 'Kyoto', country: 'Japan', date: 'Apr 2026', note: '',
         photos: ['photos/kyoto-1.jpg'], video: 'https://youtu.be/…' }  */
    /* The line under "The passport" */
    tagline: 'Just some of the travels',
    /* Your travel film, shown under the passport */
    film: { title: 'My travels', url: 'https://youtu.be/hieFM4jkhnQ' },
    /* stamp picks the watercolour: hawaii, vermont, maine, nyc, atlanta, india,
       canada, california, washington, bangladesh, korea, dubai, scarolina, florida, rhodeisland or newhampshire. Leave it out for a new place and it
       gets a simple ink stamp until a painted one is made.
       date, note, photos and video are optional; blanks stay hidden.      */
    places: [
      { name: 'Hawaii', stamp: 'hawaii', date: '', note: '', photos: [], video: '' },
      { name: 'Vermont', stamp: 'vermont', date: '', note: '', photos: [], video: '' },
      { name: 'Maine', stamp: 'maine', date: '', note: '', photos: [], video: '' },
      { name: 'New York City', stamp: 'nyc', date: '', note: '', photos: [], video: '' },
      { name: 'Atlanta', stamp: 'atlanta', date: '', note: '', photos: [], video: '' },
      { name: 'India', stamp: 'india', date: '', note: '', photos: [], video: '' },
      { name: 'Canada', stamp: 'canada', date: '', note: '', photos: [], video: '' },
      { name: 'California', stamp: 'california', date: '', note: '', photos: [], video: '' },
      { name: 'Washington, DC', stamp: 'washington', date: '', note: '', photos: [], video: '' },
      { name: 'Bangladesh', stamp: 'bangladesh', date: '', note: '', photos: [], video: '' },
      { name: 'South Korea', stamp: 'korea', date: '', note: '', photos: [], video: '' },
      { name: 'Dubai', stamp: 'dubai', date: '', note: '', photos: [], video: '' },
      { name: 'South Carolina', stamp: 'scarolina', date: '', note: '', photos: [], video: '' },
      { name: 'Florida', stamp: 'florida', date: '', note: '', photos: [], video: '' },
      { name: 'Rhode Island', stamp: 'rhodeisland', date: '', note: '', photos: [], video: '' },
      { name: 'New Hampshire', stamp: 'newhampshire', date: '', note: '', photos: [], video: '' }
    ]
  }
};
