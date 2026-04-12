import type { ReactNode } from "react";
import AdminLayout from "../component/layout/AdminLayout";
import CreateAdmin from "../pages/admin/CreateAdmin";
import CreateFaculty from "../pages/admin/CreateFaculty";
import CreateStudent from "../pages/admin/CreateStudent";
import { NavLink, type RouteObject } from "react-router-dom";

type TSidebarItem = {
  key: string;
  label: React.ReactNode;
  children?: TSidebarItem[];
};

const adminPaths = [
  {
    name: "Dashboard",
    path: "dashboard", 
    element: <AdminLayout />,
  },
  {
    name: "User Management",
    children: [
      {
        name: "Create Student",
        path: "create-student",
        element: <CreateStudent />,
      },
      {
        name: "Create Admin",
        path: "create-admin",
        element: <CreateAdmin />,
      },
      {
        name: "Create Faculty",
        path: "create-faculty",
        element: <CreateFaculty />,
      },
    ],
  },
];

export const adminSidebarItems: TSidebarItem[] = adminPaths.reduce(
  (acc: TSidebarItem[], item) => {

    
    if (item.path && item.element) {
      acc.push({
        key: item.name,
        label: <NavLink to={`/admin/${item.path}`}>{item.name}</NavLink>,
      });
    }

   
    if (item.children) {
      acc.push({
        key: item.name,
        label: item.name,
        children: item.children.map((child) => ({
          key: child.name,
          label: (
            <NavLink to={`/admin/${child.path}`}>
              {child.name}
            </NavLink>
          ),
        })),
      });
    }

    return acc; 
  },
  []
);

export const adminRoutes: RouteObject[] = adminPaths.reduce(
  (acc: RouteObject[], item) => {

    
    if (item.path && item.element) {
      acc.push({
        path: item.path,
        element: item.element,
      });
    }

    
    if (item.children) {
      item.children.forEach((child) => {
        acc.push({
          path: child.path,
          element: child.element,
        });
      });
    }

    return acc; 
  },
  []
);



// export const AdminPaths = [
//   {
//     index:true,
//     element:<AdminLayout></AdminLayout>
//   },
//   {
//     path:'dashboard',
//     element:<AdminLayout></AdminLayout>
//   },
//   {
//     path:'create-student',
//     element:<CreateStudent></CreateStudent>
//   },
//   {
//     path:'create-admin',
//     element:<CreateAdmin></CreateAdmin>
//   },
//   {
//     path:'create-faculty',
//     element:<CreateFaculty></CreateFaculty>
//   }
// ]