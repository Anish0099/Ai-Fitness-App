import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getActivityDetail } from '../services/api';
import { Box, Card, CardContent, Divider, Typography } from '@mui/material';

type ActivityRecommendation = {
    recommendation?: string;
    improvements?: string[];
    suggestions?: string[];
    safety?: string[];
};

type ActivityDetailData = {
    type: string;
    duration: string;
    caloriesBurned: string;
    createdAt: string;
} & ActivityRecommendation;

const ActivityDetail = () => {
    const { id } = useParams<{ id: string }>();
  const [activity, setActivity] = useState<ActivityDetailData | null>(null);

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        if (!id) {
          return;
        }
        const response = await getActivityDetail(id);
        setActivity(response.data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchActivityDetail();
  }, [id]);

  if (!id) {
    return <Typography>Missing activity id.</Typography>
  }

  if (!activity) {
    return <Typography>Loading...</Typography>
  }

  const hasRecommendation = Boolean(
    activity.recommendation ||
      activity.improvements?.length ||
      activity.suggestions?.length ||
      activity.safety?.length
  );
  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 2 }}>
            <Card sx={{ mb: 2 }}>
                <CardContent>
                    <Typography variant="h5" gutterBottom>Activity Details</Typography>
                    <Typography>Type: {activity.type}</Typography>
                    <Typography>Duration: {activity.duration} minutes</Typography>
                    <Typography>Calories Burned: {activity.caloriesBurned}</Typography>
                    <Typography>Date: {new Date(activity.createdAt).toLocaleString()}</Typography>
                </CardContent>
            </Card>

            {hasRecommendation && (
                <Card>
                    <CardContent>
                        <Typography variant="h5" gutterBottom>AI Recommendation</Typography>
                        <Typography variant="h6">Analysis</Typography>
                  <Typography component="p" sx={{ mb: 2 }}>{activity.recommendation}</Typography>
                        
                        <Divider sx={{ my: 2 }} />
                        
                        <Typography variant="h6">Improvements</Typography>
                        {activity.improvements?.map((improvement, index) => (
                          <Typography key={index} component="p" sx={{ mb: 1 }}>• {improvement}</Typography>
                        ))}
                        
                        <Divider sx={{ my: 2 }} />
                        
                        <Typography variant="h6">Suggestions</Typography>
                        {activity.suggestions?.map((suggestion, index) => (
                          <Typography key={index} component="p" sx={{ mb: 1 }}>• {suggestion}</Typography>
                        ))}
                        
                        <Divider sx={{ my: 2 }} />
                        
                        <Typography variant="h6">Safety Guidelines</Typography>
                        {activity.safety?.map((safety, index) => (
                          <Typography key={index} component="p" sx={{ mb: 1 }}>• {safety}</Typography>
                        ))}
                    </CardContent>
                </Card>
            )}
        </Box>
  )
}

export default ActivityDetail