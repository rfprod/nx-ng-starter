import { IsString, MaxLength, MinLength } from 'class-validator';

/** Maximum number of characters allowed in a prompt. */
const MAX_PROMPT_LENGTH = 4000;

/** Request body for running the agent. */
export class AppRunAgentDto {
  /**
   * The prompt to send to the agent.
   *
   * Must be between 1 and {@link MAX_PROMPT_LENGTH} characters. Validation errors return a 400 response.
   */
  @IsString()
  @MinLength(1)
  @MaxLength(MAX_PROMPT_LENGTH)
  public prompt!: string;
}
