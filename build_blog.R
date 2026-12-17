library(yaml)
library(jsonlite)

files <- list.files(
  "blog",
  pattern = "\\.qmd$",
  full.names = TRUE,
  ignore.case = TRUE
)

read_metadata <- function(file) {

  lines <- readLines(file, warn = FALSE, encoding = "UTF-8")

  delimiters <- which(trimws(lines) == "---")

  if (length(delimiters) < 2 || delimiters[1] != 1) {
    stop("Invalid YAML header: ", file)
  }

  metadata <- yaml.load(
    paste(lines[2:(delimiters[2] - 1)], collapse = "\n"),
    eval.expr = FALSE
  )

  if (isTRUE(metadata$draft)) return(NULL)

  if (is.null(metadata$title) || is.null(metadata$date)) {
    stop("Missing title or date: ", file)
  }

  filename <- tools::file_path_sans_ext(basename(file))

  image <- ""

  if (!is.null(metadata$image) && nzchar(metadata$image)) {

    source_image <- file.path("blog", metadata$image)
    target_dir <- "docs/assets/images/blog"

    dir.create(target_dir, recursive = TRUE, showWarnings = FALSE)

    target_name <- paste0(
      filename, ".", tools::file_ext(source_image)
    )

    if (!file.copy(
      source_image,
      file.path(target_dir, target_name),
      overwrite = TRUE
    )) {
      stop("Cannot copy image: ", source_image)
    }

    image <- paste0("./assets/images/blog/", target_name)
  }

  list(
    title = metadata$title,
    date = as.character(metadata$date),
    description = if (is.null(metadata$description)) {
      ""
    } else metadata$description,
    categories = I(as.character(unlist(metadata$categories))),
    image = image,
    url = paste0("./articles/blog/", filename, ".html")
  )
}

posts <- Filter(Negate(is.null), lapply(files, read_metadata))

if (length(posts) > 0) {
  dates <- vapply(posts, function(x) x$date, character(1))
  posts <- posts[order(dates, decreasing = TRUE)]
}

json <- toJSON(
  posts,
  auto_unbox = TRUE,
  pretty = TRUE
)

dir.create("docs/assets/js", recursive = TRUE, showWarnings = FALSE)

writeLines(
  paste0("window.blogPosts = ", json, ";"),
  "docs/assets/js/blog-data.js",
  useBytes = TRUE
)

message("Blog updated: ", length(posts), " posts.")