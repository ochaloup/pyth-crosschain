import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PythLazerSolanaContract } from "../target/types/pyth_lazer_solana_contract";
import PythLazerSolanaIDL from "../target/idl/pyth_lazer_solana_contract.json";
import VoterIdl from "./test-idl/idl/voter.json";
import {VoterStakeRegistry} from "./test-idl/types/voter";
import { BN } from "bn.js";
import { PublicKey } from "@solana/web3.js";

describe("pyth-lazer-solana-contract", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace
    .PythLazerSolanaContract as Program<PythLazerSolanaContract>;

  it("Is initialized!", async () => {
    const topAuthorityKeypair = anchor.web3.Keypair.generate();

    const tx = await program.methods
      .initialize(topAuthorityKeypair.publicKey, anchor.web3.PublicKey.unique())
      .rpc();
    console.log("Your transaction signature", tx);

    const trustedSigner1 = anchor.web3.PublicKey.unique();
    const tx2 = await program.methods
      .update(trustedSigner1, new BN(42))
      .accounts({ topAuthority: topAuthorityKeypair.publicKey })
      .signers([topAuthorityKeypair])
      .rpc();
    console.log("Your transaction signature", tx2);
  });
});

async function getProgram(): Promise<Program<PythLazerSolanaContract>> {
  
  const provider = anchor.AnchorProvider.env();
  const program = new Program<PythLazerSolanaContract>(
        PythLazerSolanaIDL,
        provider
      )
  const storageYouKnow = await program.account.storage.fetch(new PublicKey("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS"))
  return program;
}

function getProgram2(): Program<VoterStakeRegistry> {
  
  const provider = anchor.AnchorProvider.env();
  const program = new Program<VoterStakeRegistry>(
        VoterIdl,
        provider
      )
      program.account.voter.fetch(new PublicKey("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS"));
  return program;
}