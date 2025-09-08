import React, { use, useEffect, useState } from "react";
import "animate.css";
import { Badge, Button, Card, DatePicker, Empty, Form, Input, Modal, Select, Tag } from "antd";
import { Plus } from "lucide-react";
import { usePlanner } from "./store/usePlanner";

const getRandomColor = () => {
  const colors = ['bg-red-100', 'bg-blue-100', 'bg-green-100', 'bg-yellow-100', 'bg-purple-100', 'bg-pink-100', 'bg-indigo-100'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const App = () => {

  const [form] = Form.useForm()

  const [open, setOpen] = useState(false)
  const [timer,setTimer] = useState(new Date().toLocaleTimeString())
  const {tasks,addTasks,deleteTasks,deleteAllTasks,updateTaskStatus} = usePlanner()

  const highestTask = tasks.filter((task) => task.priority === "highest")
  const mediumTask = tasks.filter((task) => task.priority === "medium")
  const lowestTask = tasks.filter((task) => task.priority === "lowest")


  const createTask = (values) => {
    const newTask = {
      ...values,
      id: Date.now(),
      status: "pending",
      createdAt: new Date().toLocaleDateString(),
      color: getRandomColor()
    }
    addTasks(newTask)
    handleClose()
  }

  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTasks(id)
    }
  }

   const deleteAlTasks = () =>{
     if (window.confirm('Are you sure you want to delete ALL tasks? This cannot be undone.')) {
       deleteAllTasks()
     }
   }

  const handleClose = ( ) => {
    setOpen(false)
    form.resetFields()
  }

  const updateStatus = (id, newStatus) => {
    updateTaskStatus(id, newStatus)
  }
  
  useEffect(()=>{
    const interval = setInterval(()=>{
      setTimer(new Date().toLocaleTimeString())
    },1000)

    return () => clearInterval(interval)
  },[])

  return (
    <div className="h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 overflow-hidden">
      <nav className="bg-gradient-to-r from-indigo-700 via-slate-900 to-slate-900 h-[70px] fixed top-0 left-0 w-full flex justify-between items-center px-8 shadow-xl backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/5 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
            <span className="text-xl font-bold text-white">PL</span>
          </div>
          <h1 className="text-xl text-white font-bold tracking-wide">Task Planner</h1>
        </div>

        <div className="flex items-center gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20">
              <DatePicker className="bg-transparent border-none" />
            </div>
            <div className="text-lg font-mono text-white/90 hidden lg:block bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20">
              {timer}
            </div>

            <button 
              onClick={()=>setOpen(true)} 
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg py-2.5 px-4 text-white text-sm flex items-center hover:scale-105 transition-all duration-300 shadow-lg font-medium gap-2 border border-white/20"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </button>

            <button onClick={deleteAlTasks} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">Delete all tasks</button>

        </div>
      </nav>

      <section className="h-[calc(100%-140px)] fixed top-[70px]  left-0 w-full overflow-x-auto overflow-y-visible p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-8 bg-gray-300">
        <div className="lg:h-full lg:min-h-0  h[300px] ">
          <Badge.Ribbon
            text="highest"
            className="bg-gradient-to-br !from-rose-500 !via-pink-500 !to-rose-500 !font-medium !z-[9999] "
          />

          <div className="bg-white h-full min-h-0 overflow-auto p-4 rounded-lg space-y-8 ">
            <div className="flex flex-col  gap-8 ">

                {
                  highestTask.length === 0 && (
                    <>
                      <Empty description="There is no task added to highest prioity "/>
                        <button 
                            onClick={()=>setOpen(true)} 
                            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg py-2.5 px-4 w-30 mx-auto text-white text-sm flex items-center hover:scale-105 transition-all duration-300 shadow-lg font-medium gap-2 border border-white/20"
                          >
                            <Plus className="w-4 h-4" />
                            Add Task
                        </button>

                    </>
                  )
                }

              {
                highestTask.map((item) => (
                   <Card hoverable key={item.id} className={item.color}>
                      <Card.Meta
                      title={item.title}
                      description={item.description}
                      />
                      <div className="text-xs text-gray-500 mt-2">Created: {item.createdAt}</div>
                      <div className="mt-4 flex justify-between capitalize items-center">
                       <div>
                          <Tag>
                            {item.status}
                          </Tag>
                          <Tag onClick={() => deleteTask(item.id)} className="!bg-rose-500 py-1 px-2 !text-white cursor-pointer hover:!bg-rose-600">Delete</Tag>

                       </div>
                        <Select size="small" placeholder="change status" value={item.status} onChange={(value) => updateStatus(item.id, value)}>
                          <Select.Option value="pending">Pending</Select.Option>
                          <Select.Option value="InProgress">In Progress</Select.Option>
                          <Select.Option value="completed">Completed</Select.Option>
                        </Select>
                      </div>
                    </Card>
                ))
              }
            </div>
          </div>
        </div>


        <div className="lg:h-full lg:min-h-0  h[300px] ">
          <Badge.Ribbon
            text="Medium"
            className="bg-gradient-to-br !from-indigo-500 !via-blue-500 !to-indigo-500 !font-medium  !z-[9999]"
          />

          <div className="bg-white h-full min-h-0 overflow-auto p-4 rounded-lg space-y-8 ">
        
            <div className="flex flex-col gap-8 ">

              {
                  mediumTask.length === 0 && (
                    <>
                      <Empty description="There is no task added to medium prioity "/>
                        <button 
                            onClick={()=>setOpen(true)} 
                            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg py-2.5 px-4 w-30 mx-auto text-white text-sm flex items-center hover:scale-105 transition-all duration-300 shadow-lg font-medium gap-2 border border-white/20"
                          >
                            <Plus className="w-4 h-4" />
                            Add Task
                        </button>

                    </>
                  )
                }

               {
               mediumTask.map((item) => (
                   <Card hoverable key={item.id} className={item.color}>
                      <Card.Meta
                      title={item.title}
                      description={item.description}
                      />
                      <div className="text-xs text-gray-500 mt-2">Created: {item.createdAt}</div>
                      <div className="mt-4 flex justify-between items-center">
                       <div>
                          <Tag>
                            {item.status}
                          </Tag>
                          <Tag onClick={() => deleteTask(item.id)} className="!bg-rose-500 py-1 px-2 !text-white cursor-pointer hover:!bg-rose-600">Delete</Tag>

                       </div>
                        <Select size="small" placeholder="change status" value={item.status} onChange={(value) => updateStatus(item.id, value)}>
                          <Select.Option value="pending">Pending</Select.Option>
                          <Select.Option value="InProgress">In Progress</Select.Option>
                          <Select.Option value="completed">Completed</Select.Option>
                        </Select>
                      </div>
                    </Card>
                ))
              }
            </div>
          </div>
        </div>


        <div className="lg:h-full lg:min-h-0  h[300px] ">
          <Badge.Ribbon
            text="lowest"
            className="bg-gradient-to-br !from-amber-500 !via-orange-500 !to-amber-500 !font-medium  !z-[9999]"
          />

          <div className="bg-white h-full min-h-0 overflow-auto p-4 rounded-lg space-y-8 ">
            
            <div className="flex flex-col gap-8 ">

                {
                  lowestTask.length === 0 && (
                    <>
                      <Empty description="There is no task added to lowest prioity "/>
                        <button 
                            onClick={()=>setOpen(true)} 
                            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg py-2.5 px-4 w-30 mx-auto text-white text-sm flex items-center hover:scale-105 transition-all duration-300 shadow-lg font-medium gap-2 border border-white/20"
                          >
                            <Plus className="w-4 h-4" />
                            Add Task
                        </button>

                    </>
                  )
                }

             {
                lowestTask.map((item) => (
                   <Card hoverable key={item.id} className={item.color}>
                      <Card.Meta
                      title={item.title}
                      description={item.description}
                      />
                      <div className="text-xs text-gray-500 mt-2">Created: {item.createdAt}</div>
                      <div className="mt-4 flex justify-between items-center">
                       <div>
                          <Tag>
                            {item.status}
                          </Tag>
                          <Tag onClick={() => deleteTask(item.id)} className="!bg-rose-500 py-1 px-2 !text-white cursor-pointer hover:!bg-rose-600">Delete</Tag>

                       </div>
                        <Select size="small" placeholder="change status" value={item.status} onChange={(value) => updateStatus(item.id, value)}>
                          <Select.Option value="pending">Pending</Select.Option>
                          <Select.Option value="InProgress">In Progress</Select.Option>
                          <Select.Option value="completed">Completed</Select.Option>
                        </Select>
                      </div>
                    </Card>
                ))
              }
            </div>
          </div>
        </div>

      </section>



      <footer className="bg-slate-900 backdrop-blur-2xl text-black h-[70px] fixed bottom-0 left-0 w-full flex items-center justify-between px-8 shadow-xl ">
        <div className="flex items-center gap-6"> 
          <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm py-2 text-white px-4 rounded-lg border border-gray-700">
            <span className="text-sm  font-bold">Total Tasks:</span>
            <span className="text-lg font-bold  ml-2">{tasks.length}</span>
          </div>
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 py-2 px-4 text-white font-bold rounded-lg border border-white/20">
            <span className="text-sm ">Completed:</span>
            <span className="text-lg font-bold  ml-2">{tasks.filter((task)=>task.status === "completed").length}</span>
          </div>
        </div>
        <div className="text-sm text-white/60">
          © 2024 Task Planner
        </div>
      </footer>


      <Modal open={open} footer={null} onCancel={handleClose} maskClosable  >
        <h1 className="text-lg mb-4 font-semibold">New task</h1>

        <Form onFinish={createTask}  form={form}>
          <Form.Item
            name="title"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input placeholder="Task title" />
          </Form.Item>

          <Form.Item
            name="description"

            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input.TextArea placeholder="Task description" rows={5}/>
          </Form.Item>

          <Form.Item
            name="priority"
            required={[{required:true}]}

            rules={[
              {
                required: true,
              },
            ]}
          >
           <Select placeholder="choose your priority">
            <Select.Option value="highest">Hishest</Select.Option>
            <Select.Option value="medium">Medium</Select.Option>
            <Select.Option value="lowest">Lowest</Select.Option>
           </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>

        </Form>
      </Modal>

    </div>
  );
};

export default App;
