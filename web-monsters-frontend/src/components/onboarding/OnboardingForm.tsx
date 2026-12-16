'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { Http } from '@/libraries/http';
import { Button } from '../ui/button';
import { toast } from '../ui/toast';

type TOnboardingFormValues = {
  timezone: string;
  pet: string;
};

const OnboardingForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<TOnboardingFormValues>({
    timezone: 'America/New_York',
    pet: 'dog',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
    setIsLoading(true);
    const res = await Http.instance.post({
      url: '/users/bootstrap',
      body: data,
    });
    if (res.statusCode !== 200) {
      toast.add({
        type: 'error',
        title: 'Error',
        description: res.message,
        priority: 'high',
      });
      setIsLoading(false);
      return;
    }
    toast.add({
      type: 'success',
      title: 'Success',
      description: 'The user has been onboarded successfully.',
      priority: 'high',
    });
    router.replace('/app');
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <select
          name="timezone"
          id="timezone"
          value={data.timezone}
          onChange={(e) => setData({ ...data, timezone: e.target.value })}
        >
          <option value="">Select a timezone</option>
          <option value="America/New_York">America/New_York</option>
          <option value="America/Los_Angeles">America/Los_Angeles</option>
          <option value="America/Chicago">America/Chicago</option>
          <option value="America/Denver">America/Denver</option>
          <option value="America/Phoenix">America/Phoenix</option>
          <option value="America/Los_Angeles">America/Los_Angeles</option>
          <option value="America/Chicago">America/Chicago</option>
          <option value="America/Denver">America/Denver</option>
        </select>

        <select
          name="pet"
          id="pet"
          value={data.pet}
          onChange={(e) => setData({ ...data, pet: e.target.value })}
        >
          <option value="">Select a pet</option>
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
          <option value="bird">Bird</option>
          <option value="fish">Fish</option>
          <option value="other">Other</option>
        </select>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Submit'}
        </Button>
      </div>
    </form>
  );
};

export default OnboardingForm;
