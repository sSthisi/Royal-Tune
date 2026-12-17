
/* ==========================================
   ROYAL-TUNE — COMPLETE JAVASCRIPT
   Original collection + Supabase features
========================================== */


/* ==========================================
   1. ORIGINAL SONG COLLECTION
========================================== */

const categories = [
  {
    id: "travel",
    name: "Travel",
    description: "Melodies for every journey.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
    songs: [
      {title:"Tout donner"},
      {title:"KU LO SA"},
      {title:"Genie in a Bottle"},
      {title:"Fuera Del Planeta"},
      {title:"duduka beat"},
      {title:"FREAKED OUT"},
      {title:"Love Me Back (Fayahh Beat)"},
      {title:"Eenie Meenie"},
      {title:"One Love"},
      {title:"X - cover"},
      {title:"How You Like That"},
      {title:"ROXANNE"},
      {title:"Bye Bye Bye"},
      {title:"Mirrors"},
      {title:"R.I.P."},
      {title:"7 rings"},
      {title:"Wind - Naruto Ending Theme"},
      {title:"BAILA LENTO"},
      {title:"Heat Waves",url:"https://www.youtube.com/results?search_query=Heat+Waves+Glass+Animals"},
      {title:"STAY (with Justin Bieber)",url:"https://www.youtube.com/results?search_query=STAY+The+Kid+LAROI+Justin+Bieber"},
      {title:"Bad Habits",url:"https://www.youtube.com/results?search_query=Bad+Habits+Ed+Sheeran"},
      {title:"Blinding Lights",url:"https://www.youtube.com/results?search_query=Blinding+Lights+The+Weeknd"},
      {title:"Rasputin",url:"https://www.youtube.com/results?search_query=Rasputin+Majestic+Boney+M"},
      {title:"Dancin - Krono Remix",url:"https://www.youtube.com/results?search_query=Dancin+Krono+Remix+Aaron+Smith"},
      {title:"I Like Me Better",url:"https://www.youtube.com/results?search_query=I+Like+Me+Better+Lauv"},
      {title:"Chained To The Rhythm",url:"https://www.youtube.com/results?search_query=Chained+To+The+Rhythm+Katy+Perry"},
      {title:"Shape of You",url:"https://www.youtube.com/results?search_query=Shape+of+You+Ed+Sheeran"},
      {title:"Moves Like Jagger",url:"https://www.youtube.com/results?search_query=Moves+Like+Jagger+Maroon+5"},
      {title:"Here With Me",url:"https://www.youtube.com/results?search_query=Here+With+Me+Marshmello+CHVRCHES"},
      {title:"The Nights",url:"https://www.youtube.com/results?search_query=The+Nights+Avicii"},
      {title:"Get Lucky (Radio Edit)",url:"https://www.youtube.com/results?search_query=Get+Lucky+Daft+Punk"},
      {title:"Starboy",url:"https://www.youtube.com/results?search_query=Starboy+The+Weeknd+Daft+Punk"},
      {title:"I Feel It Coming",url:"https://www.youtube.com/results?search_query=I+Feel+It+Coming+The+Weeknd"},
      {title:"Uptown Funk",url:"https://www.youtube.com/results?search_query=Uptown+Funk+Mark+Ronson+Bruno+Mars"},
      {title:"That's What I Like",url:"https://www.youtube.com/results?search_query=That%27s+What+I+Like+Bruno+Mars"},
      {title:"Billionaire",url:"https://www.youtube.com/results?search_query=Billionaire+Travie+McCoy+Bruno+Mars"},
      {title:"Sugar",url:"https://www.youtube.com/results?search_query=Sugar+Maroon+5"},
      {title:"Lean On",url:"https://www.youtube.com/results?search_query=Lean+On+Major+Lazer"},
      {title:"We Don't Talk Anymore",url:"https://www.youtube.com/results?search_query=We+Don%27t+Talk+Anymore+Charlie+Puth"},
      {title:"Cheap Thrills",url:"https://www.youtube.com/results?search_query=Cheap+Thrills+Sia"},
      {title:"Stereo Hearts",url:"https://www.youtube.com/results?search_query=Stereo+Hearts+Gym+Class+Heroes"},
      {title:"There's Nothing Holdin' Me Back",url:"https://www.youtube.com/results?search_query=There%27s+Nothing+Holdin+Me+Back+Shawn+Mendes"},
      {title:"Stitches",url:"https://www.youtube.com/results?search_query=Stitches+Shawn+Mendes"}
    ]
  },

  {
    id: "peace",
    name: "Peace",
    description: "A little peace for the mind and soul.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
    songs: [
      {title:"Nuvole Bianche",url:"https://www.youtube.com/results?search_query=Nuvole+Bianche+Ludovico+Einaudi"},
      {title:"Experience",url:"https://www.youtube.com/results?search_query=Experience+Ludovico+Einaudi"},
      {title:"Clair de Lune",url:"https://www.youtube.com/results?search_query=Clair+de+Lune+Debussy"},
      {title:"Weightless",url:"https://www.youtube.com/results?search_query=Weightless+Marconi+Union"},
      {title:"Comptine d'un autre été",url:"https://www.youtube.com/results?search_query=Comptine+d%27un+autre+ete+Yann+Tiersen"},
      {title:"Sunset Lover",url:"https://www.youtube.com/results?search_query=Sunset+Lover+Petit+Biscuit"},
      {title:"Bloom",url:"https://www.youtube.com/results?search_query=Bloom+The+Paper+Kites"},
      {title:"A Moment Apart",url:"https://www.youtube.com/results?search_query=A+Moment+Apart+ODESZA"}
    ]
  },

  {
    id: "nostalgia",
    name: "Nostalgia",
    description: "Some melodies take us back in time.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
    songs: [
      {title:"Memories",url:"https://open.spotify.com/track/2b8fOow8UzyDFAE27YhOZM?si=d3dd2f45a3024724"},
      {title:"Cheap Thrills",url:"https://open.spotify.com/track/378iszndTZAR4dH8kwsLC6?si=334756ac84c14037"},
      {title:"Shameless",url:"https://open.spotify.com/track/2ogKhhoMClkFXek7ZgxAhN?si=691043b944334961"},
      {title:"People You Know",url:"https://open.spotify.com/track/63mdJr3NMY3wReOkNE6c6W?si=fdfbd15b1f074eef"},
      {title:"Havana",url:"https://open.spotify.com/track/1rfofaqEpACxVEHIZBJe6W?si=ff2326d1b8004604"},
      {title:"Never Be the Same",url:"https://open.spotify.com/track/4eWQlBRaTjPPUlzacqEeoQ?si=30de6b92fd564072"},
      {title:"Side to Side",url:"https://open.spotify.com/track/44ONERBHALxftQNWq6dmyd?si=5adbeb12cf1e40d3"},
      {title:"Attention",url:"https://open.spotify.com/track/5cF0dROlMOK5uNZtivgu50?si=a44e3761e46c4d05"},
      {title:"LA Girls",url:"https://open.spotify.com/track/6pQadiopoIsS4x78tjSkJt?si=8e1e1d0b5f1744af"},
      {title:"E.T.",url:"https://open.spotify.com/track/4z8ssgZfs5TzKiO8HaGWXO?si=10b71249710649d7"},
      {title:"Harleys In Hawaii",url:"https://open.spotify.com/track/5nCthAh3jt4xKuLJAifAaR?si=ce9e89b932d64a8d"},
      {title:"Dark Horse",url:"https://open.spotify.com/track/4jbmgIyjGoXjY01XxatOx6?si=dee5e974152b4744"},
      {title:"7 rings",url:"https://open.spotify.com/track/6ocbgoVGwYJhOv1GgI9NsF?si=3b6acb5c58cc4c11"},
      {title:"Ride or Die",url:"https://open.spotify.com/track/5oYVxFt2k4SkVp6wzVsFWN?si=a5543dece9134417"},
      {title:"Ride It",url:"https://open.spotify.com/track/2YSrlOiR9kyiqUURfYwDXI?si=4912f6665c514dee"},
      {title:"All the Stars",url:"https://open.spotify.com/track/3GCdLUSnKSMJhs4Tj6CV3s?si=b38237faa8bb4f28"},
      {title:"Sao Paulo",url:"https://open.spotify.com/track/7DY756WOLyOz2Xnhw4EFiC?si=1627d04d19d542ca"},
      {title:"Starboy",url:"https://open.spotify.com/track/7MXVkk9YMctZqd1Srtv4MB?si=60af01e57ea34303"},
      {title:"Popular",url:"https://open.spotify.com/track/6WzRpISELf3YglGAh7TXcG?si=219168b2f97248ca"}
    ]
  },

  {
    id: "tutorials",
    name: "Tutorials",
    description: "My piano learning collection.",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1000",
    songs: [
      {title:"Interstellar",url:"https://youtu.be/OQeUvNHR0Ac?si=dsuNqzORP8REXAZE"},
      {title:"Harry Potter Theme",url:"https://youtu.be/13ldZyukxPE?si=Hinx-dOuhOY4fOE6"},
      {title:"Love Story",url:"https://youtube.com/shorts/VIJ2szN9WUs?si=5T4t5ttjXAemYm3h"},
      {title:"Perfect",url:"https://youtu.be/gvqT2Rft9dk?si=ytclSRXbOkNeU0Sl"},
      {title:"A Thousand Years",url:"https://youtu.be/WRcNOP3Bre0?si=p4BfqkHsbDTEKxP"},
      {title:"Until I Found You",url:"https://youtu.be/ElCWCGmJq6o?si=Y32ezH19z-dSLmAP"},
      {title:"Die With a Smile",url:"https://youtu.be/K3floXId_2k?si=K0vMa0-_HRGY8Mno"},
      {title:"Dandelions",url:"https://youtu.be/ndiOMiFcfB4?si=UvO_0HiADsLpZs-3"},
      {title:"Treat You Better",url:"https://youtu.be/MiHh4y4PBpg?si=t7SEaapKwzoUu3cl"},
      {title:"River Flows in You",url:"https://youtu.be/F321-HLwHvY?si=yMabiFyad0RqUiC1"},
      {title:"My Heart Will Go On",url:"https://youtu.be/prbzAG1zKV8?si=gVkzKw-IXQ-ITMMc"},
      {title:"Let It Go",url:"https://youtu.be/hsxYQ43TJyQ?si=LQ4RCuQ3-FsryALI"}
    ]
  },

  {
    id: "lazy-days",
    name: "Lazy Days",
    description: "For slow days and little happy moments.",
    image: "https://images.unsplash.com/photo-1445116572660-ae3f14c6a8f7?w=1000",
    songs: [
      {title:"Banana Pancakes",url:"https://www.youtube.com/results?search_query=Banana+Pancakes+Jack+Johnson"},
      {title:"Sunday Best",url:"https://www.youtube.com/results?search_query=Sunday+Best+Surfaces"},
      {title:"Put Your Records On",url:"https://www.youtube.com/results?search_query=Put+Your+Records+On+Corinne+Bailey+Rae"},
      {title:"Best Part",url:"https://www.youtube.com/results?search_query=Best+Part+Daniel+Caesar+HER"},
      {title:"I'm Yours",url:"https://www.youtube.com/results?search_query=Im+Yours+Jason+Mraz"},
      {title:"Here Comes the Sun",url:"https://www.youtube.com/results?search_query=Here+Comes+the+Sun+The+Beatles"},
      {title:"Sweet Pea",url:"https://www.youtube.com/results?search_query=Sweet+Pea+Amos+Lee"},
      {title:"Coffee",url:"https://www.youtube.com/results?search_query=Coffee+beabadoobee"}
    ]
  }
];


/* ==========================================
   2. SUPABASE CONNECTION
========================================== */

const SUPABASE_URL = "https://vusfcgxtidgjmqhblrew.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_2zmrz5PjAaxQPfXZw8u_DQ_w8QAG2f4";
const OWNER_USER_ID = "d3c55841-ba75-489b-b62c-a566727801f5";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);


/* ==========================================
   3. HTML ELEMENTS
========================================== */

const categoryGrid = document.getElementById("categoryGrid");
const categoryPage = document.getElementById("categoryPage");
const categoryBanner = document.getElementById("categoryBanner");
const categoryTitle = document.getElementById("categoryTitle");
const categoryDescription = document.getElementById("categoryDescription");
const songList = document.getElementById("songList");
const songCount = document.getElementById("songCount");
const backButton = document.getElementById("backButton");

const suggestionForm = document.getElementById("suggestionForm");
const suggestionCategory = document.getElementById("suggestionCategory");
const suggestionMessage = document.getElementById("suggestionMessage");
const suggestionSubmit = document.getElementById("suggestionSubmit");

const ownerPanel = document.getElementById("ownerPanel");
const ownerLoginForm = document.getElementById("ownerLoginForm");
const ownerLoginMessage = document.getElementById("ownerLoginMessage");
const ownerDashboard = document.getElementById("ownerDashboard");
const pendingSuggestions = document.getElementById("pendingSuggestions");

const categoryForm = document.getElementById("categoryForm");
const categoryNameInput = document.getElementById("categoryName");
const categoryDescriptionInput = document.getElementById("categoryDescriptionInput");
const categoryImageInput = document.getElementById("categoryImage");
const categoryMessage = document.getElementById("categoryMessage");
const categoryManagementList = document.getElementById("categoryManagementList");
const categorySubmit = document.getElementById("categorySubmit");
const cancelCategoryEdit = document.getElementById("cancelCategoryEdit");

let activeCategory = null;
let isOwner = false;
let editingCategoryId = null;


/* ==========================================
   4. URL VALIDATION
========================================== */

function safeExternalUrl(value) {
  if (!value) return null;

  try {
    const parsed = new URL(value);

    return ["https:", "http:"].includes(parsed.protocol)
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}


/* ==========================================
   5. CATEGORY DROPDOWN
========================================== */

function populateCategoryOptions() {
  suggestionCategory.innerHTML =
    '<option value="">Select a category</option>';

  categories.forEach(function(category) {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    suggestionCategory.appendChild(option);
  });
}


/* ==========================================
   6. LOAD CATEGORIES FROM SUPABASE
========================================== */

async function loadCategoriesFromDatabase() {
  const { data, error } = await db
    .from("categories")
    .select("id, name, description, image")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Could not load categories:", error);
    return false;
  }

  const originalIds = [
    "travel", "peace", "nostalgia", "tutorials", "lazy-days"
  ];

  // Remove custom categories that have been deleted from Supabase.
  for (let i = categories.length - 1; i >= 0; i--) {
    const category = categories[i];

    if (
      !originalIds.includes(category.id) &&
      !data.some(function(item) {
        return item.id === category.id;
      })
    ) {
      categories.splice(i, 1);
    }
  }

  data.forEach(function(dbCategory) {
    const existing = categories.find(function(category) {
      return category.id === dbCategory.id;
    });

    if (existing) {
      existing.name = dbCategory.name;
      existing.description = dbCategory.description;
      existing.image = dbCategory.image;
    } else {
      categories.push({
        id: dbCategory.id,
        name: dbCategory.name,
        description: dbCategory.description,
        image: dbCategory.image,
        songs: []
      });
    }
  });

  return true;
}


/* ==========================================
   7. SHOW HOMEPAGE CATEGORIES
========================================== */

async function showCategories() {
  categoryGrid.innerHTML = "";

  const { data: approvedSongs, error } = await db
    .from("songs")
    .select("category")
    .eq("status", "approved");

  const songCounts = {};

  if (!error && approvedSongs) {
    approvedSongs.forEach(function(song) {
      songCounts[song.category] =
        (songCounts[song.category] || 0) + 1;
    });
  }

  categories.forEach(function(category) {
    const card = document.createElement("article");
    card.className = "category-card";
    card.style.backgroundImage = `url("${category.image}")`;

    const content = document.createElement("div");
    content.className = "card-content";

    const title = document.createElement("h3");
    title.textContent = category.name;

    const totalSongs =
      category.songs.length + (songCounts[category.id] || 0);

    const count = document.createElement("p");
    count.textContent = `${totalSongs} melodies`;

    content.append(title, count);
    card.appendChild(content);

    card.addEventListener("click", function() {
      openCategory(category.id);
    });

    categoryGrid.appendChild(card);
  });

  // Add More card
  const addCard = document.createElement("article");
  addCard.className = "category-card add-category-card";

  addCard.innerHTML = `
    <div class="card-content">
      <span class="plus-symbol">+</span>
      <h3>Add More</h3>
      <p>Add another category or suggest a song</p>
    </div>
  `;

  addCard.addEventListener("click", async function() {
    if (isOwner) {
      ownerPanel.hidden = false;
      ownerLoginForm.hidden = true;
      ownerDashboard.hidden = false;

      await loadCategoryManagement();
      await loadOwnerSuggestions();

      categoryForm.scrollIntoView({ behavior: "smooth" });
    } else {
      activeCategory = null;

      document.getElementById("categories").hidden = true;
      categoryPage.hidden = false;

      categoryTitle.textContent = "Suggest a melody";
      categoryDescription.textContent =
        "Choose a category and share a song suggestion.";

      categoryBanner.style.backgroundImage = "none";
      songList.innerHTML = "";
      songCount.textContent = "";

      suggestionCategory.value = "";
      suggestionMessage.textContent = "";

      document.getElementById("suggestionSection").scrollIntoView({
        behavior: "smooth"
      });
    }
  });

  categoryGrid.appendChild(addCard);
}


/* ==========================================
   8. DISPLAY SONGS
========================================== */

function addSongToPage(song) {
  const item = document.createElement("li");
  item.className = "song-item";

  const link = safeExternalUrl(song.url);

  if (link) {
    const anchor = document.createElement("a");
    anchor.className = "song-title";
    anchor.textContent = song.title;
    anchor.href = link;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    item.appendChild(anchor);
  } else {
    const title = document.createElement("span");
    title.className = "song-title no-link";
    title.textContent = song.title;
    item.appendChild(title);
  }

  songList.appendChild(item);
}


/* ==========================================
   9. OPEN CATEGORY
========================================== */

async function openCategory(categoryId) {
  const selectedCategory = categories.find(
    category => category.id === categoryId
  );

  if (!selectedCategory) return;

  activeCategory = selectedCategory;

  document.getElementById("categories").hidden = true;
  categoryPage.hidden = false;

  categoryTitle.textContent = selectedCategory.name;
  categoryDescription.textContent = selectedCategory.description;

  categoryBanner.style.backgroundImage =
    `url("${selectedCategory.image}")`;

  songList.innerHTML = "";

  selectedCategory.songs.forEach(addSongToPage);

  songCount.textContent =
    `${selectedCategory.songs.length} songs`;

  suggestionCategory.value = selectedCategory.id;
  suggestionMessage.textContent = "";
  suggestionMessage.className = "form-message";

  const { data, error } = await db
    .from("songs")
    .select("title,url")
    .eq("category", selectedCategory.id)
    .eq("status", "approved")
    .order("created_at", { ascending: true });

  if (!error && data) {
    data.forEach(addSongToPage);

    songCount.textContent =
      `${selectedCategory.songs.length + data.length} songs`;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ==========================================
   10. BACK TO HOMEPAGE
========================================== */

function goBackHome() {
  categoryPage.hidden = true;
  document.getElementById("categories").hidden = false;

  activeCategory = null;

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ==========================================
   11. SONG SUGGESTION FORM
========================================== */

suggestionForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const title =
    document.getElementById("suggestionTitle").value.trim();

  const rawUrl =
    document.getElementById("suggestionUrl").value.trim();

  const category = suggestionCategory.value;
  const url = rawUrl ? safeExternalUrl(rawUrl) : null;

  suggestionMessage.className = "form-message";
  suggestionMessage.textContent = "";

  if (!title || !category) {
    suggestionMessage.textContent =
      "Please enter a song title and choose a category.";
    suggestionMessage.classList.add("error");
    return;
  }

  if (rawUrl && !url) {
    suggestionMessage.textContent =
      "Please enter a valid YouTube or Spotify link.";
    suggestionMessage.classList.add("error");
    return;
  }

  suggestionSubmit.disabled = true;
  suggestionSubmit.textContent = "Submitting...";

  const { error } = await db
    .from("songs")
    .insert({
      title: title,
      url: url,
      category: category
    });

  suggestionSubmit.disabled = false;
  suggestionSubmit.textContent = "Submit suggestion";

  if (error) {
    console.error("Suggestion submission failed:", error);

    suggestionMessage.textContent =
      "Sorry, your suggestion could not be submitted. Please try again.";

    suggestionMessage.classList.add("error");
    return;
  }

  suggestionForm.reset();

  if (activeCategory) {
    suggestionCategory.value = activeCategory.id;
  }

  suggestionMessage.textContent =
    "Thank you! Your suggestion has been sent for review.";

  suggestionMessage.classList.add("success");
});


/* ==========================================
   12. CREATE AND EDIT CATEGORY
========================================== */

categoryForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  if (!isOwner) {
    categoryMessage.textContent =
      "Only the owner can manage categories.";
    return;
  }

  const name = categoryNameInput.value.trim();
  const description = categoryDescriptionInput.value.trim();
  const image = categoryImageInput.value.trim();

  if (!name || !description || !image) {
    categoryMessage.textContent = "Please fill in all fields.";
    return;
  }

  if (!safeExternalUrl(image)) {
    categoryMessage.textContent = "Please enter a valid image URL.";
    return;
  }

  const generatedId = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!generatedId) {
    categoryMessage.textContent =
      "Please enter a valid category name.";
    return;
  }

  const alreadyExists = categories.some(function(category) {
    return category.id === generatedId &&
      category.id !== editingCategoryId;
  });

  if (alreadyExists) {
    categoryMessage.textContent =
      "This category name already exists.";
    return;
  }

  const wasEditing = Boolean(editingCategoryId);

  categorySubmit.disabled = true;

  categoryMessage.textContent = wasEditing
    ? "Updating category..."
    : "Creating category...";

  let result;

  if (wasEditing) {
    result = await db
      .from("categories")
      .update({
        name: name,
        description: description,
        image: image
      })
      .eq("id", editingCategoryId);
  } else {
    result = await db
      .from("categories")
      .insert({
        id: generatedId,
        name: name,
        description: description,
        image: image
      });
  }

  categorySubmit.disabled = false;

  if (result.error) {
    console.error("Category save failed:", result.error);

    categoryMessage.textContent =
      "Could not save category. Please try again.";

    return;
  }

  categoryForm.reset();

  editingCategoryId = null;
  categorySubmit.textContent = "Create category";
  cancelCategoryEdit.hidden = true;

  categoryMessage.textContent = wasEditing
    ? "Category updated successfully!"
    : "Category created successfully!";

  await loadCategoriesFromDatabase();
  populateCategoryOptions();
  await showCategories();
  await loadCategoryManagement();
});


/* ==========================================
   13. CATEGORY MANAGEMENT LIST
========================================== */

async function loadCategoryManagement() {
  categoryManagementList.innerHTML = "";

  categories.forEach(function(category) {
    const item = document.createElement("div");
    item.className = "category-management-item";

    const name = document.createElement("span");
    name.textContent = category.name;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function() {
      editingCategoryId = category.id;

      categoryNameInput.value = category.name;
      categoryDescriptionInput.value = category.description;
      categoryImageInput.value = category.image;

      categorySubmit.textContent = "Update category";
      cancelCategoryEdit.hidden = false;
      categoryMessage.textContent = "";

      categoryForm.scrollIntoView({ behavior: "smooth" });
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    const originalIds = [
      "travel", "peace", "nostalgia", "tutorials", "lazy-days"
    ];

    if (originalIds.includes(category.id)) {
      deleteButton.disabled = true;
      deleteButton.title = "Original categories are protected";
    }

    deleteButton.addEventListener("click", async function() {
      if (!isOwner) return;

      const confirmed = confirm(
        `Are you sure you want to delete "${category.name}"?`
      );

      if (!confirmed) return;

      const { error } = await db
        .from("categories")
        .delete()
        .eq("id", category.id);

      if (error) {
        console.error("Category deletion failed:", error);

        alert(
          "Could not delete this category. It may contain songs."
        );

        return;
      }

      if (editingCategoryId === category.id) {
        categoryForm.reset();
        editingCategoryId = null;
        categorySubmit.textContent = "Create category";
        cancelCategoryEdit.hidden = true;
      }

      await loadCategoriesFromDatabase();
      populateCategoryOptions();
      await showCategories();
      await loadCategoryManagement();
    });

    item.append(name, editButton, deleteButton);
    categoryManagementList.appendChild(item);
  });
}


/* ==========================================
   14. CANCEL CATEGORY EDIT
========================================== */

cancelCategoryEdit.addEventListener("click", function() {
  categoryForm.reset();

  editingCategoryId = null;

  categorySubmit.textContent = "Create category";
  cancelCategoryEdit.hidden = true;

  categoryMessage.textContent = "";
});


/* ==========================================
   15. OWNER ACCESS PANEL
========================================== */

document.getElementById("ownerAccessButton")
  .addEventListener("click", function() {
    ownerPanel.hidden = false;
  });

document.getElementById("closeOwnerPanel")
  .addEventListener("click", function() {
    ownerPanel.hidden = true;
  });


/* ==========================================
   16. OWNER LOGIN
========================================== */

ownerLoginForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  ownerLoginMessage.textContent = "Signing in...";
  ownerLoginMessage.className = "form-message";

  const email =
    document.getElementById("ownerEmail").value.trim();

  const password =
    document.getElementById("ownerPassword").value;

  const { data, error } = await db.auth.signInWithPassword({
    email,
    password
  });

  if (
    error ||
    !data.user ||
    data.user.id !== OWNER_USER_ID
  ) {
    await db.auth.signOut();

    isOwner = false;

    ownerLoginMessage.textContent =
      "Sign-in failed. Check your owner account details.";

    ownerLoginMessage.classList.add("error");
    return;
  }

  isOwner = true;

  ownerLoginMessage.textContent = "";
  ownerLoginForm.hidden = true;
  ownerDashboard.hidden = false;

  await loadCategoryManagement();
  await loadOwnerSuggestions();
});


/* ==========================================
   17. LOAD PENDING SONG SUGGESTIONS
========================================== */

async function loadOwnerSuggestions() {
  pendingSuggestions.innerHTML =
    "<p>Loading suggestions...</p>";

  const { data, error } = await db
    .from("songs")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  if (error) {
    pendingSuggestions.textContent =
      "Could not load suggestions. Check your Supabase policies.";
    return;
  }

  pendingSuggestions.innerHTML = "";

  if (!data.length) {
    pendingSuggestions.textContent =
      "No pending suggestions right now.";
    return;
  }

  data.forEach(function(song) {
    const card = document.createElement("article");
    card.className = "suggestion-admin-card";

    const heading = document.createElement("h4");
    heading.textContent = song.title;

    const category = categories.find(
      item => item.id === song.category
    );

    const details = document.createElement("p");
    details.textContent =
      `Category: ${category ? category.name : song.category}`;

    card.append(heading, details);

    const safeUrl = safeExternalUrl(song.url);

    if (safeUrl) {
      const urlLine = document.createElement("p");
      const link = document.createElement("a");

      link.href = safeUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open song link";
      link.style.color = "#e9a6dc";

      urlLine.appendChild(link);
      card.appendChild(urlLine);
    }

    const actions = document.createElement("div");
    actions.className = "admin-actions";

    const approve = document.createElement("button");
    approve.type = "button";
    approve.textContent = "Approve";

    approve.addEventListener("click", function() {
      updateSuggestion(song.id, "approved");
    });

    const reject = document.createElement("button");
    reject.type = "button";
    reject.className = "reject-button";
    reject.textContent = "Reject";

    reject.addEventListener("click", function() {
      deleteSuggestion(song.id);
    });

    actions.append(approve, reject);
    card.appendChild(actions);

    pendingSuggestions.appendChild(card);
  });
}


/* ==========================================
   18. APPROVE SONG SUGGESTION
========================================== */

async function updateSuggestion(id, status) {
  if (!isOwner) return;

  const { error } = await db
    .from("songs")
    .update({ status: status })
    .eq("id", id);

  if (error) {
    alert(
      "Could not approve this suggestion. Please check the database policies."
    );
    return;
  }

  await loadOwnerSuggestions();
  await showCategories();
}


/* ==========================================
   19. REJECT SONG SUGGESTION
========================================== */

async function deleteSuggestion(id) {
  if (!isOwner) return;

  if (!confirm("Reject and delete this suggestion?")) {
    return;
  }

  const { error } = await db
    .from("songs")
    .delete()
    .eq("id", id);

  if (error) {
    alert(
      "Could not delete this suggestion. Please check the database policies."
    );
    return;
  }

  await loadOwnerSuggestions();
}


/* ==========================================
   20. OWNER SIGN OUT
========================================== */

document.getElementById("ownerSignOut")
  .addEventListener("click", async function() {
    isOwner = false;

    await db.auth.signOut();

    ownerDashboard.hidden = true;
    ownerLoginForm.hidden = false;

    document.getElementById("ownerPassword").value = "";

    ownerLoginMessage.textContent = "You have signed out.";
    ownerLoginMessage.className = "form-message";

    categoryForm.reset();
    editingCategoryId = null;
    categorySubmit.textContent = "Create category";
    cancelCategoryEdit.hidden = true;

    ownerPanel.hidden = true;
  });


/* ==========================================
   21. INITIALIZE WEBSITE
========================================== */

backButton.addEventListener("click", goBackHome);

async function initializeWebsite() {
  await loadCategoriesFromDatabase();

  populateCategoryOptions();

  await showCategories();

  // Restore owner status if the owner has an existing session.
  const { data, error } = await db.auth.getUser();

  if (!error && data.user && data.user.id === OWNER_USER_ID) {
    isOwner = true;

    ownerLoginForm.hidden = true;
    ownerDashboard.hidden = false;

    await loadCategoryManagement();
    await loadOwnerSuggestions();
  }
}

initializeWebsite();
