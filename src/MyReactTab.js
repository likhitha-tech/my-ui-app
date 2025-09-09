import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Home from './Home';
import Menu from './Menu';
import Person from './Person';
import Sample from './Sample';
import Lifecucle from './LifeCucle';
import OnChangeEvent from './OnChangeEvent';

function MyReactTab(){
    return(
  <Tabs>
    <TabList>
      <Tab>Home</Tab>
      <Tab>Menu</Tab>
      <Tab>Person</Tab>
      <Tab>Sample</Tab>
      <Tab>Lifecycle</Tab>
      <Tab>ChangeEvent</Tab>
    </TabList>

    <TabPanel>

      <Home></Home>
    </TabPanel>
    <TabPanel>
        <Menu></Menu>
      <h2>Any content 2</h2>
    </TabPanel>
    <TabPanel><Person></Person></TabPanel>
    <TabPanel><Sample></Sample></TabPanel>
    <TabPanel><Lifecucle></Lifecucle></TabPanel>
    <TabPanel>
        <OnChangeEvent></OnChangeEvent>
    </TabPanel>
  </Tabs>
);
}
export default MyReactTab;