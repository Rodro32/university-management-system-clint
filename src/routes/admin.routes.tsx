import AdminLayout from "../component/layout/AdminLayout";
import CreateAdmin from "../pages/admin/CreateAdmin";
import CreateFaculty from "../pages/admin/CreateFaculty";
import CreateStudent from "../pages/admin/CreateStudent";

export const AdminPaths = [
  {
    index:true,
    element:<AdminLayout></AdminLayout>
  },
  {
    path:'dashboard',
    element:<AdminLayout></AdminLayout>
  },
  {
    path:'create-student',
    element:<CreateStudent></CreateStudent>
  },
  {
    path:'create-admin',
    element:<CreateAdmin></CreateAdmin>
  },
  {
    path:'create-faculty',
    element:<CreateFaculty></CreateFaculty>
  }
]