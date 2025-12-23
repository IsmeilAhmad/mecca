import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'

const Tabs = () => {
  return (
    <div>
      <TabGroup>
        <TabList className="bg-blue1 rounded-[20px] flex items-center justify-center p-1">
          <Tab className="font-poppins inline-flex items-center cursor-pointer justify-center px-[13px] font-semibold text-[10px] leading-3.5 text-white1 h-[26px] rounded-[20px] focus:not-data-focus:outline-none focus:ring-0 data-focus:outline-transparent data-focus:outline-0 data-selected:bg-black1 data-selected:text-primary">Swap</Tab>
          <Tab className="font-poppins inline-flex items-center cursor-pointer justify-center px-[13px] font-semibold text-[10px] leading-3.5 text-white1 h-[26px] rounded-[20px] focus:not-data-focus:outline-none focus:ring-0 data-focus:outline-transparent data-focus:outline-0 data-selected:bg-black1 data-selected:text-primary">Limit</Tab> 
        </TabList> 
      </TabGroup>
    </div>
  )
}

export default Tabs