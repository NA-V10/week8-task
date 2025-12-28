import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { X } from 'lucide-react';

const TaskModal = ({ isOpen, onClose, onSubmit }) => {
    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
            status: 'TODO',
        },
        validationSchema: Yup.object({
            title: Yup.string().required('Required'),
            description: Yup.string(),
        }),
        onSubmit: (values) => {
            onSubmit(values);
            formik.resetForm();
            onClose();
        },
    });

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-gray-900 w-full max-w-md rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
                    <h2 className="text-xl font-bold text-white">Create New Task</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={formik.handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
                        <input
                            name="title"
                            type="text"
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="e.g. Design System"
                            {...formik.getFieldProps('title')}
                        />
                        {formik.touched.title && formik.errors.title && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.title}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea
                            name="description"
                            rows="3"
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="Brief description of the task..."
                            {...formik.getFieldProps('description')}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
                    >
                        Create Task
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TaskModal;
