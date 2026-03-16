import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Heading, Text } from "@chakra-ui/react";
import * as API from "../services/launches";

export function RocketDetails() {
  const { launchId } = useParams();

  const [rocket, setRocket] = useState(null);

  useEffect(() => {
    async function loadRocket() {
      const launch = await API.getLaunchById(launchId);
      setRocket(launch?.rocket);
    }

    loadRocket();
  }, [launchId]);

  if (!rocket) {
    return <Text m={4}>Loading rocket...</Text>;
  }

  return (
    <Box bg="gray.100" p={4} m={4} borderRadius="lg">
      <Heading>{rocket.configuration?.name}</Heading>

      <Text mt={2}>
        <strong>Family:</strong> {rocket.configuration?.family}
      </Text>

      <Text mt={2}>
        <strong>Manufacturer:</strong>{" "}
        {rocket.configuration?.manufacturer?.name}
      </Text>

      <Text mt={2}>
        <strong>Description:</strong>{" "}
        {rocket.configuration?.description}
      </Text>
    </Box>
  );
}