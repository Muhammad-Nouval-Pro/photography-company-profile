import Container from "./Container"

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} NOUVAL PHOTO. All rights reserved.
        </p>
        <div className="flex gap-3 text-sm">
          <a className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white" href="#home">
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  )
}
