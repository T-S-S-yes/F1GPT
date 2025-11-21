import PromptSuggestionButton from "./PromptSuggestionButton"

const PromptSuggestionsRow=(onPromptClick)=>{
  const prompts=[
    "somroteuong",
    "iouheuwgjnjn"
  ]
  return (
    <div className="prompt-suggestion-row">
      {prompts.map((prompt,index)=><PromptSuggestionButton key={`suggestion-${index}`} text={prompt}
      onClick={onPromptClick}/>)}
    </div>
  )
}

export default PromptSuggestionsRow