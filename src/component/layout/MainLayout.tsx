import { Layout, Menu, type MenuProps } from "antd";
import { UploadOutlined, UserOutlined, VideoCameraOutlined } from '@ant-design/icons';
import { createElement } from "react";
import { Outlet } from "react-router-dom";
const { Header, Content, Footer, Sider } = Layout;

const items : MenuProps['items']= [
  {
    key:'1',
    label:'Dashborad'
  },
  {
    key:'2',
    label:'Profile'
  },
  {
    key:'3',
    label:'User Management',
    children:[
      {
        key:'1',
        label:'student'
      },
      {
        key:'2',
        label:'admin'
      },
    ]
  }
]
const MainLayout = () => {
  return (
    <div>
       <Layout style={{height:'100vh'}}>
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        onBreakpoint={broken => {
          console.log(broken);
        }}
        onCollapse={(collapsed, type) => {
          console.log(collapsed, type);
        }}
      >
        <div style={{color:"white", 
        display:"flex",
        justifyContent:"center", 
        alignContent:"center"}}>
        <h1>University</h1>
        </div>
        <Menu theme="dark" mode="inline" defaultSelectedKeys={['4']} items={items} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0,  }} />
        <Content style={{ margin: '24px 16px 0' }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
            }}
          >
            <Outlet></Outlet>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
    </div>
  );
};

export default MainLayout;


