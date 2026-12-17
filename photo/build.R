# run "Rscript build.R"
# Find all album folders
folders <- list.dirs(
  "images",
  recursive = FALSE,
  full.names = TRUE
)

folders <- sort(folders)

# Create output folder
dir.create("albums", showWarnings = FALSE)

# Homepage
homepage <- c(
  "---",
  'title: "Photography"',
  'subtitle: "Moments worth remembering."',
  "---",
  "",
  "::: {.album-grid}",
  ""
)

for (folder in folders) {

  album_name <- basename(folder)

  # Find images
  photos <- list.files(
    folder,
    pattern = "\\.(jpg|jpeg|png|webp)$",
    ignore.case = TRUE,
    full.names = TRUE
  )

  photos <- sort(photos)

  if (length(photos) == 0) next

  # Select cover image
  cover <- photos[
    tolower(basename(photos)) == "cover.jpg"
  ]

  if (length(cover) == 0) {
    cover <- photos[1]
  }

  # Generate album filename
  album_file <- paste0(album_name, ".qmd")

  # Add album card to homepage
  homepage <- c(
    homepage,
    sprintf(
      '[![](<%s>) **%s** (%d photos)](<albums/%s>){.album-card}',
      cover[1],
      album_name,
      length(photos),
      album_file
    ),
    ""
  )

  # Generate individual album
  album <- c(
    "---",
    paste0("title: ", encodeString(album_name, quote = '"')),
    "---",
    "",
    "[← Back to Photography](../index.qmd)",
    "",
    ":::: {.photo-gallery}",
    ""
  )

  for (photo in photos) {

  md_file <- paste0(
    tools::file_path_sans_ext(photo),
    ".md"
  )

  caption <- if (file.exists(md_file)) {
    readLines(md_file, warn = FALSE, encoding = "UTF-8")
  } else {
    character(0)
  }

  album <- c(
    album,
    "::: {.photo-item}",
    "",
    sprintf(
      '![](<../%s>){group="gallery"}',
      photo
    ),
    "",
    caption,
    "",
    ":::",
    ""
  )
}

  album <- c(album, "::::")

  writeLines(
    album,
    file.path("albums", album_file)
  )
}

# Save homepage
homepage <- c(homepage, ":::")

writeLines(homepage, "index.qmd")

# Render website
status <- system2("quarto", "render")

if (status != 0) {
  stop("Quarto rendering failed.")
}