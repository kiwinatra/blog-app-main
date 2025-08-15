import { useWeb3 } from '@web3-react/core';
import { ethers } from 'ethers';
import { IPFSStatsStorage } from '@decentralized-stats/sdk';

export default function BlockchainAuthenticator({ children }) {
  const { account, library } = useWeb3();
  const [signedStats, setSignedStats] = useState(null);

  const verifyStats = async (rawData) => {
    const ipfsHash = await IPFSStatsStorage.upload(rawData);
    const signer = library.getSigner();
    const signature = await signer.signMessage(ipfsHash);
    
    const verified = await IPFSStatsStorage.verify(
      account,
      signature,
      ipfsHash
    );

    setSignedStats({ ...rawData, ipfsHash, signature });
  };

  return (
    <Web3ReactProvider connectors={[injectedConnector]}>
      {children({ signedStats, verifyStats })}
    </Web3ReactProvider>
  );
}