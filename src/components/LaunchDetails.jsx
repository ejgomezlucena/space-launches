import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Box, Text, Heading, Image, Button } from "@chakra-ui/react";
import * as API from "../services/launches";
import dayjs from "dayjs";

export function LaunchDetails() {
  const { launchId } = useParams();

  const [launch, setLaunch] = useState(null);

  useEffect(() => {
    API.getLaunchById(launchId).then(setLaunch);
  }, [launchId]);

  if (!launch) {
    return <Text m={4}>Loading...</Text>;
  }

  const missionName = launch.name?.includes("|")
    ? launch.name.split("|")[1].trim()
    : launch.name;

  return (
    <Box bg="gray.100" p={4} m={4} borderRadius="lg">
      <Heading mb={4}>{missionName}</Heading>

      <Text>
        <strong>Date:</strong>{" "}
        {dayjs(launch.net).format("D MMMM YYYY")}
      </Text>

      <Text>
        <strong>Status:</strong> {launch.status?.name}
      </Text>

      {launch.image?.image_url && (
        <Image
          src={launch.image.image_url}
          alt={launch.name}
          mt={4}
          borderRadius="md"
        />
      )}

      <Link to={`/rocket/${launch.id}`}>
        <Button mt={4} colorScheme="purple">
          Rocket Details
        </Button>
      </Link>
    </Box>
  );
}