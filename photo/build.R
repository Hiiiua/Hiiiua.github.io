# run "Rscript build.R"

library(magick)

add_watermark <- function(input, output,
                          text = "© Your Name",
                          gravity = "southeast",
                          color = "rgba(255,255,255,0.55)",
                          size = 0.022,
                          font = "Arial",
                          strokecolor = "rgba(255,255,255,0.35)"
                          ) {

  # Read original image
  img <- image_read(input)[1]

  # Correct image orientation
  img <- image_orient(img)

  # Resize without enlarging small images
  img <- image_resize(img, "1800x1800>")

  # Remove image metadata
  img <- image_strip(img)

  # Get image dimensions
  info <- image_info(img)

  # Automatically adjust font size and margin
  font_size <- max(12, round(info$width * size))
  margin <- round(info$width * 0.025)

  # Add watermark
  img <- image_annotate(
    img,
    text = text,
    gravity = gravity,
    location = sprintf("+%d+%d", margin, margin),
    size = font_size,
    color = color,
    font = font,
    strokecolor=strokecolor
  )

  # Save processed image
  image_write(
    img,
    path = output,
    quality = 85
  )
}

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
  # Create watermarked album folder
output_folder <- file.path(
  "watermarked",
  album_name
)

dir.create(
  output_folder,
  recursive = TRUE,
  showWarnings = FALSE
)

# Generate watermarked images
for (photo in photos) {

  output_file <- file.path(
    output_folder,
    basename(photo)
  )

  add_watermark(
    input = photo,
    output = output_file,
    text = "© M.H. | Photography",
    color = "rgba(130, 171, 190, 0.55)",
    gravity = "south",
    size = 0.022,
    font="Allura"
  )
}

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
      file.path(output_folder, basename(cover[1])),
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
        file.path(output_folder, basename(photo))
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