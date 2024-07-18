import React, { useEffect, useState } from 'react'
import Table from '../../../../components/common/Table/Table'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { deleteCategory, getAllCategories } from '../../../../redux/slices/MenuSlice';

const Categories = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const menu = useSelector((state) => state.menu);
  const [data, setData] = useState([]);

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "name", label: "Category Name", link: false },
  ];

  const actions = [
    {
      type:"edit",
      label:"Edit",
      handler:(id)=> navigate(`/category/edit/${id}`)
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        const res = window.confirm("Are you sure, Delete this Item? ");
        if (res) {
          dispatch(deleteCategory(id)).then((res) => {
            if (res?.payload?.success) {
              toast.success("Category deleted successfully");
              dispatch(getAllCategories());
              navigate("/categories");
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      },
    },
  ];

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  useEffect(() => {
    const data = menu.menuItems;
    setData(data);
  }, [menu.menuItems])
  return (
    <div className="max-w-[900px] mx-auto my-5">
      <Table 
        columns={columns}
        data={menu.menuItems}
        linkPrefix="/types/edit"
        actions={actions}
        prefix={"/categories/category"}
      />
    </div>
  )
}

export default Categories