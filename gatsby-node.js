const path = require("path")

const slugify = string => {
  const a =
    "àáâäæãåāăąçćčđďèéêëēėęěğǵḧîïíīįìłḿñńǹňôöòóœøōõőṕŕřßśšşșťțûüùúūǘůűųẃẍÿýžźż·/_,:;"
  const b =
    "aaaaaaaaaacccddeeeeeeeegghiiiiiilmnnnnoooooooooprrsssssttuuuuuuuuuwxyyzzz------"
  const p = new RegExp(a.split("").join("|"), "g")

  return string
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(p, c => b.charAt(a.indexOf(c))) // Replace special characters
    .replace(/&/g, "-and-") // Replace & with 'and'
    .replace(/[^\w\-]+/g, "") // Remove all non-word characters
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, "") // Trim - from end of text
}

exports.createPages = ({ actions }) => {
  const { createRedirect } = actions
  createRedirect({
    fromPath: "https://www.formradgjof.is/admin",
    toPath: "https://form.sanity.studio/",
    isPermanent: true,
    force: true,
  })
}

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions
  const allProjectsQueryResults = await graphql(`
    query ProjectsQuery {
      allSanityVerk(sort: { _createdAt: DESC }) {
        edges {
          node {
            description {
              _rawChildren
            }
            imagesGallery {
              asset {
                gatsbyImageData(width: 1600)
              }
            }
            title
            type
          }
        }
      }
    }
  `)

  const projectTemplate = path.resolve(`src/templates/project.js`)
  const projects = allProjectsQueryResults.data.allSanityVerk.edges
  projects.forEach((projectItem, index) => {
    const nextTitle = projects[(index + 1) % projects.length].node.title
    createPage({
      path: `/projects/${slugify(projectItem.node.title)}`,
      component: projectTemplate,
      context: {
        project: projectItem,
        next: { title: nextTitle, path: `/projects/${slugify(nextTitle)}/` },
      },
    })
  })
}
