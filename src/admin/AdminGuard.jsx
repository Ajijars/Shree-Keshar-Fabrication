import { Outlet } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import { useAdmin } from "./AdminContext"
import AdminLogin from "./AdminLogin"

export default function AdminGuard() {
  const { isAuthenticated } = useAdmin()

  return (
    <>
      <Helmet>
        <title>Admin Panel | Shree Keshar Fabrication Works</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
        <meta name="googlebot" content="noindex, nofollow, noarchive" />
        <meta name="bingbot" content="noindex, nofollow, noarchive" />
      </Helmet>
      {isAuthenticated ? <Outlet /> : <AdminLogin />}
    </>
  )
}
