import { useEffect, useState } from "react";
import { Box, Heading, Text } from "@chakra-ui/react";
import * as API from "../services/launches";
import { LaunchItem } from "./LaunchItem";

export function LaunchList() {
  const [launches, setLaunches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLaunches() {
      const data = await API.getAllLaunches();
      setLaunches(data);
      setLoading(false);
    }

    loadLaunches();
  }, []);

  if (loading) {
    return <Text m={4}>Loading...</Text>;
  }

  return (
    <>
      <Heading align="center" as="h1" size="lg" m={4}>
        Space Launches
      </Heading>

      <Box as="section">
        {launches.map((launch) => (
          <LaunchItem key={launch.id} launch={launch} />
        ))}
      </Box>
    </>
  );
}