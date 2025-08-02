import React from 'react';
import { useForm } from 'react-hook-form';
import dayjs from 'dayjs';

const PostSchedulerModal = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    const payload = {
      ...data,
      scheduledAt: dayjs(data.scheduledAt).toISOString(),
    };
    fetch('/api/social/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <textarea {...register('content')} placeholder="Write your post..." className="w-full" />
      <input type="datetime-local" {...register('scheduledAt')} />
      <select {...register('platform')}>
        <option value="facebook">Facebook</option>
        <option value="twitter">Twitter</option>
        <option value="linkedin">LinkedIn</option>
        <option value="instagram">Instagram</option>
      </select>
      <button type="submit" className="btn">Schedule Post</button>
    </form>
  );
};

export default PostSchedulerModal;